/// <reference lib="webworker" />
import { Mp3Encoder } from "@breezystack/lamejs";

export type EncodeRequest = {
  format: "mp3" | "wav";
  sampleRate: number;
  bitrate: number;
  channels: Float32Array[];
};

export type EncodeMessage =
  | { type: "progress"; value: number }
  | { type: "done"; blob: Blob }
  | { type: "error"; message: string };

const ctx = self as unknown as DedicatedWorkerGlobalScope;

function floatTo16(input: Float32Array, start: number, end: number): Int16Array {
  const out = new Int16Array(end - start);
  for (let i = start; i < end; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    out[i - start] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
}

function encodeMp3({ channels, sampleRate, bitrate }: EncodeRequest): Blob {
  const chans = channels.slice(0, 2);
  const encoder = new Mp3Encoder(chans.length, sampleRate, bitrate);
  const total = chans[0].length;
  const block = 1152 * 32;
  const parts: BlobPart[] = [];
  let lastReport = 0;

  for (let i = 0; i < total; i += block) {
    const end = Math.min(i + block, total);
    const left = floatTo16(chans[0], i, end);
    const chunk = chans.length > 1 ? encoder.encodeBuffer(left, floatTo16(chans[1], i, end)) : encoder.encodeBuffer(left);
    if (chunk.length) parts.push(new Uint8Array(chunk));

    const progress = end / total;
    if (progress - lastReport >= 0.01 || end === total) {
      lastReport = progress;
      ctx.postMessage({ type: "progress", value: progress } satisfies EncodeMessage);
    }
  }
  const tail = encoder.flush();
  if (tail.length) parts.push(new Uint8Array(tail));
  return new Blob(parts, { type: "audio/mpeg" });
}

function encodeWav({ channels, sampleRate }: EncodeRequest): Blob {
  const numCh = channels.length;
  const length = channels[0].length;
  const dataSize = length * numCh * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numCh, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numCh * 2, true);
  view.setUint16(32, numCh * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  let offset = 44;
  const reportEvery = Math.max(1, Math.floor(length / 100));
  for (let i = 0; i < length; i++) {
    for (let c = 0; c < numCh; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
    if (i % reportEvery === 0) ctx.postMessage({ type: "progress", value: i / length } satisfies EncodeMessage);
  }
  ctx.postMessage({ type: "progress", value: 1 } satisfies EncodeMessage);
  return new Blob([buffer], { type: "audio/wav" });
}

ctx.onmessage = (event: MessageEvent<EncodeRequest>) => {
  try {
    const blob = event.data.format === "wav" ? encodeWav(event.data) : encodeMp3(event.data);
    ctx.postMessage({ type: "done", blob } satisfies EncodeMessage);
  } catch (err) {
    ctx.postMessage({
      type: "error",
      message: err instanceof Error ? err.message : "Encoding failed.",
    } satisfies EncodeMessage);
  }
};
