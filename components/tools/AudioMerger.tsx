"use client";

import { ArrowDown, ArrowUp, CircleAlert, CloudUpload, Combine, FileAudio, Loader2, Plus, RotateCcw, Trash2, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { AudioPlayer } from "./AudioPlayer";
import {
  ALL_INPUT_EXTENSIONS,
  BITRATES,
  BITRATE_LABELS,
  FORMAT_LABELS,
  computePeaks,
  concatBuffers,
  decodeAudioFile,
  encodeAudio,
  formatBytes,
  formatTime,
  sanitizeFileName,
  validateFile,
  type OutputFormat,
} from "@/lib/audio/convert";
import { siteConfig } from "@/lib/site-config";

type Item = { id: string; file: File; buffer?: AudioBuffer; error?: string };
type Result = { url: string; name: string; size: number; duration: number; peaks: number[]; format: OutputFormat; bitrate: number };

const MAX_FILES = 20;

export function AudioMerger() {
  const ids = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [dragging, setDragging] = useState(false);
  const [gap, setGap] = useState(0);
  const [format, setFormat] = useState<OutputFormat>("mp3");
  const [bitrate, setBitrate] = useState(192);
  const [outName, setOutName] = useState("merged-audio");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const url = result?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [result?.url]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function addFiles(list: FileList | null) {
    if (!list?.length || busy) return;
    setError(null);
    setResult(null);
    const incoming = Array.from(list).slice(0, Math.max(0, MAX_FILES - items.length));
    if (list.length > incoming.length) setError(`You can merge up to ${MAX_FILES} files at once.`);
    const fresh: Item[] = [];
    for (const file of incoming) {
      const problem = validateFile(file, ALL_INPUT_EXTENSIONS, siteConfig.maxFileSizeMB);
      fresh.push({ id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`, file, error: problem ?? undefined });
    }
    setItems((prev) => [...prev, ...fresh]);
    // Decode each new file so we can show its duration and catch unreadable files early.
    for (const item of fresh) {
      if (item.error) continue;
      try {
        const buffer = await decodeAudioFile(item.file);
        setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, buffer } : p)));
      } catch (e) {
        setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, error: e instanceof Error ? e.message : "Could not read this file." } : p)));
      }
    }
    if (inputRef.current) inputRef.current.value = "";
  }

  function move(index: number, dir: -1 | 1) {
    setItems((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });
    setResult(null);
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((p) => p.id !== id));
    setResult(null);
  }

  function reset() {
    abortRef.current?.abort();
    setItems([]);
    setResult(null);
    setError(null);
    setBusy(false);
    setProgress(0);
  }

  const ready = items.filter((i) => i.buffer && !i.error);
  const decoding = items.some((i) => !i.buffer && !i.error);
  const totalDuration = ready.reduce((a, i) => a + (i.buffer?.duration ?? 0), 0) + Math.max(0, ready.length - 1) * gap;

  async function merge() {
    if (ready.length < 2 || busy || decoding) return;
    const controller = new AbortController();
    abortRef.current = controller;
    setBusy(true);
    setError(null);
    setResult(null);
    setProgress(0);
    try {
      const merged = concatBuffers(ready.map((i) => i.buffer!), gap);
      const blob = await encodeAudio(merged, format, bitrate, setProgress, { signal: controller.signal });
      const name = `${sanitizeFileName(outName)}.${format}`;
      setResult({ url: URL.createObjectURL(blob), name, size: blob.size, duration: merged.duration, peaks: computePeaks(merged, 72), format, bitrate });
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setError(e instanceof Error ? e.message : "Merging failed.");
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  return (
    <div className="card p-4 sm:p-6">
      <div className="grid gap-5 md:grid-cols-[1.25fr_1fr]">
        <div>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              if (!busy) setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              void addFiles(e.dataTransfer.files);
            }}
            className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition ${
              dragging ? "border-ember bg-accent-soft" : "border-terra/50 bg-surface-2"
            } ${items.length ? "min-h-[120px]" : "min-h-[230px]"}`}
          >
            <input
              ref={inputRef}
              id={`${ids}-files`}
              type="file"
              multiple
              accept={ALL_INPUT_EXTENSIONS.map((e) => `.${e}`).join(",")}
              className="sr-only"
              disabled={busy}
              onChange={(e) => void addFiles(e.target.files)}
            />
            {!items.length && <CloudUpload className="h-14 w-14 text-ember" strokeWidth={1.5} aria-hidden="true" />}
            <p className={`font-display font-semibold text-fg ${items.length ? "" : "mt-3 text-lg"}`}>
              {items.length ? "Add more files" : "Drag & drop the audio files to merge"}
            </p>
            <label htmlFor={`${ids}-files`} className={`btn-primary mt-3 cursor-pointer ${busy ? "pointer-events-none opacity-60" : ""}`}>
              <Plus className="h-4 w-4" aria-hidden="true" /> {items.length ? "Add Files" : "Choose Files"}
            </label>
            {!items.length && (
              <p className="mt-4 text-xs leading-5 text-muted">
                Select 2–{MAX_FILES} files: MP3, WAV, M4A, AAC, FLAC, OGG, MP4 and more
                <br />
                Files never leave your device
              </p>
            )}
          </div>

          {items.length > 0 && (
            <ol className="mt-4 space-y-2" aria-label="Files to merge, in order">
              {items.map((item, i) => (
                <li key={item.id} className={`flex items-center gap-3 rounded-xl border p-2.5 ${item.error ? "border-red-300/70 bg-red-50 dark:border-red-400/30 dark:bg-red-950/30" : "border-line bg-surface"}`}>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-sm font-bold text-ember">{i + 1}</span>
                  <FileAudio className="hidden h-5 w-5 shrink-0 text-muted sm:block" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-fg" title={item.file.name}>{item.file.name}</span>
                    <span className={`block text-xs ${item.error ? "text-red-700 dark:text-red-300" : "text-muted"}`}>
                      {item.error ??
                        (item.buffer ? (
                          `${formatTime(item.buffer.duration)} · ${formatBytes(item.file.size)}`
                        ) : (
                          <span className="inline-flex items-center gap-1"><Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" /> Reading…</span>
                        ))}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-0.5">
                    <button type="button" onClick={() => move(i, -1)} disabled={busy || i === 0} aria-label={`Move ${item.file.name} up`} className="rounded-md p-1.5 text-muted hover:bg-accent-soft hover:text-ember disabled:opacity-30">
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => move(i, 1)} disabled={busy || i === items.length - 1} aria-label={`Move ${item.file.name} down`} className="rounded-md p-1.5 text-muted hover:bg-accent-soft hover:text-ember disabled:opacity-30">
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => remove(item.id)} disabled={busy} aria-label={`Remove ${item.file.name}`} className="rounded-md p-1.5 text-muted hover:bg-red-50 hover:text-red-600 disabled:opacity-30 dark:hover:bg-red-950/40">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <form
          className="flex flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            void merge();
          }}
        >
          <h3 className="mb-3 font-display text-lg font-bold text-fg">Merge Settings</h3>
          <div className="space-y-3">
            <div>
              <label htmlFor={`${ids}-gap`} className="field-label">Gap Between Files</label>
              <select id={`${ids}-gap`} className="field" value={gap} disabled={busy} onChange={(e) => setGap(Number(e.target.value))}>
                <option value={0}>No gap (seamless)</option>
                <option value={0.5}>0.5 seconds</option>
                <option value={1}>1 second</option>
                <option value={2}>2 seconds</option>
                <option value={3}>3 seconds</option>
              </select>
            </div>
            <div>
              <label htmlFor={`${ids}-format`} className="field-label">Output Format</label>
              <select id={`${ids}-format`} className="field" value={format} disabled={busy} onChange={(e) => setFormat(e.target.value as OutputFormat)}>
                {(["mp3", "wav", "ogg"] as OutputFormat[]).map((f) => (
                  <option key={f} value={f}>{FORMAT_LABELS[f]}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${ids}-bitrate`} className="field-label">Bitrate (Audio Quality)</label>
              <select id={`${ids}-bitrate`} className="field disabled:opacity-60" value={bitrate} disabled={busy || format === "wav"} onChange={(e) => setBitrate(Number(e.target.value))}>
                {BITRATES.map((b) => (
                  <option key={b} value={b}>{BITRATE_LABELS[b]}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${ids}-name`} className="field-label">Output File Name</label>
              <div className="flex items-center rounded-lg border border-line bg-surface focus-within:border-terra focus-within:ring-2 focus-within:ring-terra/25">
                <input id={`${ids}-name`} className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-fg outline-none" value={outName} maxLength={120} disabled={busy} onChange={(e) => setOutName(e.target.value)} onBlur={() => setOutName((n) => sanitizeFileName(n))} />
                <span className="pr-3 text-sm text-muted">.{format}</span>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-4">
            {ready.length > 0 && (
              <p className="mb-2 text-center text-xs text-muted">
                {ready.length} file{ready.length === 1 ? "" : "s"} · total length {formatTime(totalDuration)}
              </p>
            )}
            {busy ? (
              <div aria-live="polite">
                <div className="mb-1.5 flex justify-between text-xs font-medium text-muted">
                  <span>Merging &amp; encoding…</span>
                  <span className="tabular-nums">{Math.round(progress * 100)}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-bg-soft" role="progressbar" aria-label="Merge progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
                  <div className="h-full rounded-full bg-gradient-to-r from-terra to-ember transition-[width]" style={{ width: `${progress * 100}%` }} />
                </div>
                <button type="button" onClick={() => abortRef.current?.abort()} className="btn-secondary mt-3 w-full text-sm">
                  <X className="h-4 w-4" aria-hidden="true" /> Cancel
                </button>
              </div>
            ) : (
              <button type="submit" className="btn-primary w-full" disabled={ready.length < 2 || decoding}>
                <Combine className="h-4 w-4" aria-hidden="true" /> Merge {ready.length >= 2 ? `${ready.length} Files` : "Files"}
              </button>
            )}
            {!busy && ready.length < 2 && <p className="mt-2 text-center text-xs text-muted">Add at least two files to merge.</p>}
            {items.length > 0 && !busy && (
              <button type="button" onClick={reset} className="mt-2 flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-ember hover:underline">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Start over
              </button>
            )}
          </div>
        </form>
      </div>

      {error && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-red-300/60 bg-red-50 p-3 text-sm text-red-800 dark:border-red-400/30 dark:bg-red-950/40 dark:text-red-200">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="flex-1">{error}</span>
          <button type="button" onClick={() => setError(null)} aria-label="Dismiss error"><X className="h-4 w-4" /></button>
        </div>
      )}

      {result && (
        <div className="mt-5" aria-live="polite">
          <AudioPlayer
            src={result.url}
            fileName={result.name}
            peaks={result.peaks}
            meta={`${result.format.toUpperCase()}${result.format === "wav" ? " · 16-bit PCM" : ` · ${result.bitrate} kbps`} · ${formatBytes(result.size)} · ${formatTime(result.duration)}`}
          />
        </div>
      )}
    </div>
  );
}
