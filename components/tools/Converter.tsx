"use client";

import { ArrowRight, CircleAlert, FileAudio, RotateCcw, Upload, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AudioPlayer } from "./AudioPlayer";
import { SiteImage } from "@/components/SiteImage";
import { YoutubeInfo } from "./YoutubeInfo";
import {
  ALL_INPUT_EXTENSIONS,
  BITRATES,
  BITRATE_LABELS,
  FORMAT_LABELS,
  baseName,
  computePeaks,
  decodeAudioFile,
  encodeAudio,
  formatBytes,
  formatTime,
  sanitizeFileName,
  validateFile,
  type OutputFormat,
} from "@/lib/audio/convert";
import { siteConfig } from "@/lib/site-config";

type Status = "idle" | "ready" | "decoding" | "encoding" | "done" | "error";

type Result = {
  url: string;
  name: string;
  size: number;
  originalSize: number;
  duration: number;
  peaks: number[];
  format: OutputFormat;
  bitrate: number;
  mono: boolean;
};

export type ConverterProps = {
  /** Lower-case extensions accepted by this converter. */
  extensions?: string[];
  dropTitle?: string;
  chooseLabel?: string;
  formatsHint?: string;
  formats?: OutputFormat[];
  defaultFormat?: OutputFormat;
  showYoutubeTab?: boolean;
  /** Show the Stereo/Mono selector. */
  showChannels?: boolean;
  defaultMono?: boolean;
  defaultBitrate?: number;
  /** Show how much smaller the output is than the input. */
  showSavings?: boolean;
  /** Compact layout (used on tool pages). */
  compact?: boolean;
};

export function Converter({
  extensions = ALL_INPUT_EXTENSIONS,
  dropTitle = "Drag & drop a video or audio file here",
  chooseLabel = "Choose File",
  formatsHint = "MP4, WAV, M4A, AAC, FLAC, OGG, WEBM, and more",
  formats = ["mp3", "wav"],
  defaultFormat = "mp3",
  showYoutubeTab = false,
  showChannels = false,
  defaultMono = false,
  defaultBitrate = 320,
  showSavings = false,
  compact = false,
}: ConverterProps) {
  const ids = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [tab, setTab] = useState<"file" | "youtube">("file");
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [format, setFormat] = useState<OutputFormat>(defaultFormat);
  const [bitrate, setBitrate] = useState(defaultBitrate);
  const [mono, setMono] = useState(defaultMono);
  const [outName, setOutName] = useState("my-audio");
  const [result, setResult] = useState<Result | null>(null);

  // Release blob URLs when replaced/unmounted.
  useEffect(() => {
    const url = result?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [result?.url]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const busy = status === "decoding" || status === "encoding";

  const pickFile = useCallback(
    (f: File | undefined | null) => {
      if (!f || busy) return;
      const problem = validateFile(f, extensions, siteConfig.maxFileSizeMB);
      if (problem) {
        setError(problem);
        setStatus("error");
        return;
      }
      setFile(f);
      setOutName(sanitizeFileName(baseName(f.name)));
      setError(null);
      setStatus("ready");
      setResult(null);
    },
    [busy, extensions],
  );

  async function convert() {
    if (!file || busy) return;
    const controller = new AbortController();
    abortRef.current = controller;
    setError(null);
    setResult(null);
    setProgress(0);
    setStatus("decoding");
    try {
      const audio = await decodeAudioFile(file);
      if (controller.signal.aborted) return;
      setStatus("encoding");
      const peaks = computePeaks(audio, 72);
      const blob = await encodeAudio(audio, format, bitrate, setProgress, { mono, signal: controller.signal });
      const name = `${sanitizeFileName(outName)}.${format}`;
      setResult({ url: URL.createObjectURL(blob), name, size: blob.size, originalSize: file.size, duration: audio.duration, peaks, format, bitrate, mono: mono || audio.numberOfChannels === 1 });
      setStatus("done");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setStatus(file ? "ready" : "idle");
        return;
      }
      setError(err instanceof Error ? err.message : "Something went wrong during conversion.");
      setStatus("error");
    } finally {
      abortRef.current = null;
    }
  }

  function cancel() {
    abortRef.current?.abort();
    setStatus(file ? "ready" : "idle");
    setProgress(0);
  }

  function reset() {
    abortRef.current?.abort();
    setFile(null);
    setResult(null);
    setError(null);
    setStatus("idle");
    setProgress(0);
    setOutName("my-audio");
    if (inputRef.current) inputRef.current.value = "";
  }

  const accept = extensions.map((e) => `.${e}`).join(",");

  const fileTabs = showYoutubeTab && (
    <div role="tablist" aria-label="Converter mode" className="grid grid-cols-2 gap-1 rounded-xl bg-bg-soft p-1">
      {(
        [
          ["file", "Convert from File", "From File", Upload],
          ["youtube", "YouTube URL (Info)", "YouTube Info", null],
        ] as const
      ).map(([key, label, shortLabel, Icon]) => (
        <button
          key={key}
          role="tab"
          type="button"
          id={`${ids}-tab-${key}`}
          aria-selected={tab === key}
          aria-controls={`${ids}-panel-${key}`}
          onClick={() => setTab(key)}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition sm:text-base ${
            tab === key ? "bg-gradient-to-b from-brown to-choco text-white shadow" : "text-fg hover:bg-surface"
          }`}
        >
          {Icon ? (
            <Icon className="h-4 w-4" aria-hidden="true" />
          ) : (
            <svg viewBox="0 0 24 18" className="h-3.5 w-5" aria-hidden="true">
              <rect width="24" height="18" rx="5" fill="#D93A22" />
              <path d="M9.5 5v8l6.5-4z" fill="#fff" />
            </svg>
          )}
          <span className="sm:hidden">{shortLabel}</span>
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className={`card ${compact ? "p-4 sm:p-5" : "p-4 sm:p-6"}`}>
      {fileTabs}

      {tab === "youtube" && showYoutubeTab ? (
        <div role="tabpanel" id={`${ids}-panel-youtube`} aria-labelledby={`${ids}-tab-youtube`} className="mt-5">
          <YoutubeInfo onUseFile={() => setTab("file")} />
        </div>
      ) : (
        <div
          role={showYoutubeTab ? "tabpanel" : undefined}
          id={`${ids}-panel-file`}
          aria-labelledby={showYoutubeTab ? `${ids}-tab-file` : undefined}
          className={showYoutubeTab ? "mt-5" : ""}
        >
          <div className="grid gap-5 md:grid-cols-[1.25fr_1fr]">
            {/* Drop zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                if (!busy) setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                pickFile(e.dataTransfer.files?.[0]);
              }}
              className={`flex min-h-[230px] flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition ${
                dragging ? "border-ember bg-accent-soft" : "border-terra/50 bg-surface-2"
              }`}
            >
              <input
                ref={inputRef}
                id={`${ids}-file`}
                type="file"
                accept={accept}
                className="sr-only"
                onChange={(e) => pickFile(e.target.files?.[0])}
                disabled={busy}
              />
              {file ? (
                <>
                  <FileAudio className="h-12 w-12 text-ember" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-3 max-w-full truncate font-display font-semibold text-fg" title={file.name}>
                    {file.name}
                  </p>
                  <p className="text-sm text-muted">{formatBytes(file.size)}</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <label htmlFor={`${ids}-file`} className={`btn-secondary cursor-pointer text-sm ${busy ? "pointer-events-none opacity-50" : ""}`}>
                      <Upload className="h-4 w-4" aria-hidden="true" /> Change file
                    </label>
                    <button type="button" onClick={reset} className="btn-secondary text-sm">
                      <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <SiteImage name="empty-upload" decorative sizes="96px" className="mx-auto max-w-24 rounded-xl" />
                  <p className="mt-3 font-display text-lg font-semibold text-fg">{dropTitle}</p>
                  <p className="text-sm text-muted">or click to browse files</p>
                  <label htmlFor={`${ids}-file`} className="btn-primary mt-4 cursor-pointer">
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    {chooseLabel}
                  </label>
                </>
              )}
              <p className="mt-4 text-xs leading-5 text-muted">
                Supported formats: {formatsHint}
                <br />
                Max file size: {siteConfig.maxFileSizeMB} MB · Files never leave your device
              </p>
            </div>

            {/* Settings */}
            <form
              className="flex flex-col"
              onSubmit={(e) => {
                e.preventDefault();
                void convert();
              }}
            >
              <h3 className="mb-3 font-display text-lg font-bold text-fg">Conversion Settings</h3>
              <div className="space-y-3">
                <div>
                  <label htmlFor={`${ids}-format`} className="field-label">
                    Output Format
                  </label>
                  <select
                    id={`${ids}-format`}
                    className="field"
                    value={format}
                    disabled={busy}
                    onChange={(e) => setFormat(e.target.value as OutputFormat)}
                  >
                    {formats.map((f) => (
                      <option key={f} value={f}>
                        {FORMAT_LABELS[f]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${ids}-bitrate`} className="field-label">
                    Bitrate (Audio Quality)
                  </label>
                  <select
                    id={`${ids}-bitrate`}
                    className="field disabled:opacity-60"
                    value={bitrate}
                    disabled={busy || format === "wav"}
                    onChange={(e) => setBitrate(Number(e.target.value))}
                  >
                    {BITRATES.map((b) => (
                      <option key={b} value={b}>
                        {BITRATE_LABELS[b]}
                      </option>
                    ))}
                  </select>
                  {format === "wav" && <p className="mt-1 text-xs text-muted">WAV is lossless 16-bit PCM — bitrate doesn’t apply.</p>}
                </div>
                {showChannels && (
                  <div>
                    <label htmlFor={`${ids}-channels`} className="field-label">
                      Channels
                    </label>
                    <select id={`${ids}-channels`} className="field" value={mono ? "mono" : "stereo"} disabled={busy} onChange={(e) => setMono(e.target.value === "mono")}>
                      <option value="stereo">Stereo (2 channels)</option>
                      <option value="mono">Mono (1 channel, smaller)</option>
                    </select>
                  </div>
                )}
                <div>
                  <label htmlFor={`${ids}-name`} className="field-label">
                    Output File Name
                  </label>
                  <div className="flex items-center rounded-lg border border-line bg-surface focus-within:border-terra focus-within:ring-2 focus-within:ring-terra/25">
                    <input
                      id={`${ids}-name`}
                      className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-fg outline-none"
                      value={outName}
                      maxLength={120}
                      disabled={busy}
                      onChange={(e) => setOutName(e.target.value)}
                      onBlur={() => setOutName((n) => sanitizeFileName(n))}
                    />
                    <span className="pr-3 text-sm text-muted">.{format}</span>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-4">
                {busy ? (
                  <div aria-live="polite">
                    <div className="mb-1.5 flex justify-between text-xs font-medium text-muted">
                      <span>{status === "decoding" ? "Reading audio…" : `Encoding ${format.toUpperCase()}…`}</span>
                      {status === "encoding" && <span className="tabular-nums">{Math.round(progress * 100)}%</span>}
                    </div>
                    <div
                      className="relative h-3 overflow-hidden rounded-full bg-bg-soft"
                      role="progressbar"
                      aria-label="Conversion progress"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={status === "encoding" ? Math.round(progress * 100) : undefined}
                    >
                      {status === "decoding" ? (
                        <div className="animate-indeterminate absolute inset-y-0 w-2/5 rounded-full bg-gradient-to-r from-terra to-ember" />
                      ) : (
                        <div className="h-full rounded-full bg-gradient-to-r from-terra to-ember transition-[width]" style={{ width: `${progress * 100}%` }} />
                      )}
                    </div>
                    <button type="button" onClick={cancel} className="btn-secondary mt-3 w-full text-sm">
                      <X className="h-4 w-4" aria-hidden="true" /> Cancel
                    </button>
                  </div>
                ) : (
                  <button type="submit" className="btn-primary w-full" disabled={!file}>
                    Convert to {format.toUpperCase()} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                {!file && !busy && <p className="mt-2 text-center text-xs text-muted">Choose a file to enable conversion.</p>}
              </div>
            </form>
          </div>

          {error && (
            <div role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-red-300/60 bg-red-50 p-3 text-sm text-red-800 dark:border-red-400/30 dark:bg-red-950/40 dark:text-red-200">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="flex-1">{error}</span>
              <button type="button" onClick={() => setError(null)} aria-label="Dismiss error">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {result && (
            <div className="mt-5" aria-live="polite">
              <AudioPlayer
                src={result.url}
                fileName={result.name}
                peaks={result.peaks}
                meta={`${result.format.toUpperCase()}${result.format === "wav" ? " · 16-bit PCM" : ` · ${result.bitrate} kbps`}${
                  result.mono ? " · Mono" : ""
                } · ${formatBytes(result.size)} · ${formatTime(result.duration)}`}
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                {showSavings ? (
                  <p className="text-sm text-muted">
                    {formatBytes(result.originalSize)} → <strong className="text-fg">{formatBytes(result.size)}</strong>{" "}
                    {result.size < result.originalSize ? (
                      <span className="font-semibold text-olive">({Math.round((1 - result.size / result.originalSize) * 100)}% smaller)</span>
                    ) : (
                      <span>(not smaller — try a lower bitrate or mono)</span>
                    )}
                  </p>
                ) : (
                  <span />
                )}
                <button type="button" onClick={reset} className="text-sm font-semibold text-ember hover:underline">
                  Convert another file
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
