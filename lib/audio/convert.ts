import type { EncodeMessage, EncodeRequest } from "./encoder.worker";

export type OutputFormat = "mp3" | "wav" | "ogg";

export const FORMAT_LABELS: Record<OutputFormat, string> = {
  mp3: "MP3",
  wav: "WAV (uncompressed)",
  ogg: "OGG (Opus)",
};

export const MIME_TYPES: Record<OutputFormat, string> = { mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg" };

export const BITRATES = [320, 256, 192, 160, 128, 96, 64, 32] as const;

export const BITRATE_LABELS: Record<number, string> = {
  320: "320 kbps (Best Quality)",
  256: "256 kbps (High Quality)",
  192: "192 kbps (Good Quality)",
  160: "160 kbps",
  128: "128 kbps (Standard)",
  96: "96 kbps (Speech)",
  64: "64 kbps (Low)",
  32: "32 kbps (Smallest)",
};

/** MP3 encoders only support these sample rates; we decode to 44.1 kHz. */
const TARGET_SAMPLE_RATE = 44100;

export const ALL_INPUT_EXTENSIONS = ["mp4", "wav", "m4a", "aac", "mp3", "flac", "ogg", "oga", "opus", "webm", "mov", "m4v", "3gp"];

export function getExtension(name: string) {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

export function baseName(name: string) {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? name : name.slice(0, dot);
}

/** Removes characters that are invalid in file names on Windows/macOS/Linux. */
export function sanitizeFileName(name: string) {
  const cleaned = name
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
  return cleaned || "audio";
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return `${h ? `${h}:` : ""}${mm}:${String(s).padStart(2, "0")}`;
}

export function validateFile(file: File, allowed: string[], maxMB: number): string | null {
  const ext = getExtension(file.name);
  if (!allowed.includes(ext)) {
    return `“.${ext || "unknown"}” files are not supported here. Accepted formats: ${allowed
      .map((e) => e.toUpperCase())
      .join(", ")}.`;
  }
  if (file.size === 0) return "This file is empty.";
  if (file.size > maxMB * 1024 * 1024) {
    return `This file is ${formatBytes(file.size)}. The maximum size is ${maxMB} MB.`;
  }
  return null;
}

export async function decodeAudioFile(file: File): Promise<AudioBuffer> {
  const data = await file.arrayBuffer();
  const Ctor: typeof AudioContext | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) throw new Error("Your browser does not support the Web Audio API.");

  let audioCtx: AudioContext;
  try {
    audioCtx = new Ctor({ sampleRate: TARGET_SAMPLE_RATE });
  } catch {
    audioCtx = new Ctor();
  }
  try {
    return await audioCtx.decodeAudioData(data);
  } catch {
    throw new Error(
      "Your browser could not read the audio in this file. It may have no audio track, use an unsupported codec, or be DRM-protected.",
    );
  } finally {
    void audioCtx.close();
  }
}

/** Computes normalised peak values (0–1) for drawing a waveform. */
export function computePeaks(buffer: AudioBuffer, bars: number): number[] {
  const data = buffer.getChannelData(0);
  const step = Math.max(1, Math.floor(data.length / bars));
  const peaks: number[] = [];
  for (let b = 0; b < bars; b++) {
    let max = 0;
    const start = b * step;
    const end = Math.min(start + step, data.length);
    for (let i = start; i < end; i += 16) {
      const v = Math.abs(data[i]);
      if (v > max) max = v;
    }
    peaks.push(max);
  }
  const top = Math.max(...peaks, 0.0001);
  return peaks.map((p) => Math.max(0.06, p / top));
}

/** Copies the channels to encode, optionally down-mixing to mono. MP3 is limited to 2 channels. */
function prepareChannels(buffer: AudioBuffer, format: OutputFormat, mono: boolean): Float32Array[] {
  const n = buffer.numberOfChannels;
  if (mono && n > 1) {
    const out = new Float32Array(buffer.length);
    for (let c = 0; c < n; c++) {
      const data = buffer.getChannelData(c);
      for (let i = 0; i < out.length; i++) out[i] += data[i] / n;
    }
    return [out];
  }
  const count = format === "wav" ? n : Math.min(2, n);
  return Array.from({ length: count }, (_, c) => buffer.getChannelData(c).slice());
}

export type EncodeOptions = { mono?: boolean; signal?: AbortSignal };

export async function encodeAudio(
  buffer: AudioBuffer,
  format: OutputFormat,
  bitrate: number,
  onProgress: (value: number) => void,
  options: EncodeOptions = {},
): Promise<Blob> {
  const channels = prepareChannels(buffer, format, options.mono ?? false);
  if (format === "ogg") {
    const { encodeOggOpus } = await import("./ogg");
    return encodeOggOpus(channels, buffer.sampleRate, bitrate, onProgress, options.signal);
  }
  return encodeInWorker(channels, buffer.sampleRate, format, bitrate, onProgress, options.signal);
}

/** Joins decoded files end-to-end (with optional silence between them) into one buffer. */
export function concatBuffers(buffers: AudioBuffer[], gapSeconds = 0): AudioBuffer {
  const sampleRate = buffers[0].sampleRate;
  const channels = Math.min(2, Math.max(...buffers.map((b) => b.numberOfChannels)));
  const gap = Math.round(gapSeconds * sampleRate);
  const lengths = buffers.map((b) => Math.round((b.length * sampleRate) / b.sampleRate));
  const total = lengths.reduce((a, l) => a + l, 0) + gap * (buffers.length - 1);
  const out = new AudioBuffer({ length: Math.max(1, total), numberOfChannels: channels, sampleRate });
  for (let c = 0; c < channels; c++) {
    const target = out.getChannelData(c);
    let offset = 0;
    buffers.forEach((b, i) => {
      if (b.sampleRate !== sampleRate) throw new Error("All files must be decoded at the same sample rate.");
      // Mono sources are copied to both output channels.
      target.set(b.getChannelData(Math.min(c, b.numberOfChannels - 1)), offset);
      offset += lengths[i] + gap;
    });
  }
  return out;
}

function encodeInWorker(
  channels: Float32Array[],
  sampleRate: number,
  format: "mp3" | "wav",
  bitrate: number,
  onProgress: (value: number) => void,
  signal?: AbortSignal,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./encoder.worker.ts", import.meta.url), { type: "module" });
    const cleanup = () => worker.terminate();

    signal?.addEventListener("abort", () => {
      cleanup();
      reject(new DOMException("Conversion cancelled.", "AbortError"));
    });

    worker.onmessage = (e: MessageEvent<EncodeMessage>) => {
      const msg = e.data;
      if (msg.type === "progress") onProgress(msg.value);
      else if (msg.type === "done") {
        cleanup();
        resolve(msg.blob);
      } else {
        cleanup();
        reject(new Error(msg.message));
      }
    };
    worker.onerror = (e) => {
      cleanup();
      reject(new Error(e.message || "The encoder crashed."));
    };

    const request: EncodeRequest = { format, bitrate, sampleRate, channels };
    worker.postMessage(request, channels.map((c) => c.buffer as ArrayBuffer));
  });
}
