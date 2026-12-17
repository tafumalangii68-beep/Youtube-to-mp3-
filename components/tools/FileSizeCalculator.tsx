"use client";

import { Calculator, Info } from "lucide-react";
import { useId, useState } from "react";

type Format = "mp3" | "aac" | "ogg" | "wav";

const FORMAT_LABELS: Record<Format, string> = {
  mp3: "MP3",
  aac: "AAC / M4A",
  ogg: "OGG Vorbis / Opus",
  wav: "WAV (uncompressed PCM)",
};

const LOSSY_BITRATES = [32, 64, 96, 128, 160, 192, 256, 320];

type Inputs = {
  h: string;
  m: string;
  s: string;
  format: Format;
  bitrate: number;
  sampleRate: number;
  bitDepth: number;
  channels: number;
};

type Output = { bytes: number; seconds: number; kbps: number; inputs: Inputs };

function compute(i: Inputs): Output | string {
  const h = Number(i.h || 0);
  const m = Number(i.m || 0);
  const s = Number(i.s || 0);
  if (![h, m, s].every((n) => Number.isFinite(n) && n >= 0)) return "Please enter valid, non-negative numbers.";
  const seconds = h * 3600 + m * 60 + s;
  if (seconds <= 0) return "Please enter a duration greater than zero.";
  if (seconds > 7 * 24 * 3600) return "Please enter a duration shorter than 7 days.";
  const kbps = i.format === "wav" ? (i.sampleRate * i.bitDepth * i.channels) / 1000 : i.bitrate;
  const bytes = (kbps * 1000 * seconds) / 8;
  return { bytes, seconds, kbps, inputs: i };
}

function fmtMiB(bytes: number) {
  const mib = bytes / 1024 / 1024;
  if (mib >= 1024) return `${(mib / 1024).toFixed(2)} GB`;
  return `${mib.toFixed(2)} MB`;
}

function durationText(sec: number) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.round((sec % 60) * 100) / 100;
  return [h && `${h} h`, (h || m) && `${m} min`, `${s} sec`].filter(Boolean).join(" ");
}

const initial: Inputs = { h: "0", m: "3", s: "45", format: "mp3", bitrate: 320, sampleRate: 44100, bitDepth: 16, channels: 2 };

export function FileSizeCalculator() {
  const id = useId();
  const [inputs, setInputs] = useState<Inputs>(initial);
  const [result, setResult] = useState<Output | string>(() => compute(initial));

  const set = <K extends keyof Inputs>(k: K, v: Inputs[K]) => setInputs((p) => ({ ...p, [k]: v }));

  const numField = (key: "h" | "m" | "s", unit: string, max?: number) => (
    <div className="flex items-center rounded-lg border border-line bg-surface focus-within:border-terra focus-within:ring-2 focus-within:ring-terra/25">
      <input
        id={`${id}-${key}`}
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        step="any"
        aria-label={unit === "h" ? "Hours" : unit === "min" ? "Minutes" : "Seconds"}
        className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-fg outline-none"
        value={inputs[key]}
        onChange={(e) => set(key, e.target.value)}
      />
      <span className="pr-3 text-sm text-muted">{unit}</span>
    </div>
  );

  return (
    <div className="card grid gap-6 p-4 sm:p-6 md:grid-cols-2">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setResult(compute(inputs));
        }}
        className="space-y-4"
      >
        <fieldset>
          <legend className="field-label">Audio Duration</legend>
          <div className="grid grid-cols-3 gap-2">
            {numField("h", "h")}
            {numField("m", "min")}
            {numField("s", "sec")}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-format`} className="field-label">
            Format
          </label>
          <select id={`${id}-format`} className="field" value={inputs.format} onChange={(e) => set("format", e.target.value as Format)}>
            {(Object.keys(FORMAT_LABELS) as Format[]).map((f) => (
              <option key={f} value={f}>
                {FORMAT_LABELS[f]}
              </option>
            ))}
          </select>
        </div>

        {inputs.format === "wav" ? (
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label htmlFor={`${id}-sr`} className="field-label">
                Sample rate
              </label>
              <select id={`${id}-sr`} className="field" value={inputs.sampleRate} onChange={(e) => set("sampleRate", Number(e.target.value))}>
                {[22050, 32000, 44100, 48000, 96000].map((r) => (
                  <option key={r} value={r}>
                    {r / 1000} kHz
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-bd`} className="field-label">
                Bit depth
              </label>
              <select id={`${id}-bd`} className="field" value={inputs.bitDepth} onChange={(e) => set("bitDepth", Number(e.target.value))}>
                {[8, 16, 24, 32].map((b) => (
                  <option key={b} value={b}>
                    {b}-bit
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-ch`} className="field-label">
                Channels
              </label>
              <select id={`${id}-ch`} className="field" value={inputs.channels} onChange={(e) => set("channels", Number(e.target.value))}>
                <option value={1}>Mono</option>
                <option value={2}>Stereo</option>
              </select>
            </div>
          </div>
        ) : (
          <div>
            <label htmlFor={`${id}-br`} className="field-label">
              Bitrate
            </label>
            <select id={`${id}-br`} className="field" value={inputs.bitrate} onChange={(e) => set("bitrate", Number(e.target.value))}>
              {LOSSY_BITRATES.map((b) => (
                <option key={b} value={b}>
                  {b} kbps
                </option>
              ))}
            </select>
          </div>
        )}

        <button type="submit" className="btn-primary w-full">
          <Calculator className="h-4 w-4" aria-hidden="true" /> Calculate File Size
        </button>
      </form>

      <div className="flex flex-col gap-4">
        <div className="rounded-xl bg-accent-soft p-5 text-center" aria-live="polite">
          <p className="font-display text-sm font-semibold text-brown dark:text-terra">Estimated File Size</p>
          {typeof result === "string" ? (
            <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-300">
              {result}
            </p>
          ) : (
            <>
              <p className="mt-2 font-display text-4xl font-extrabold text-brown dark:text-terra">≈ {fmtMiB(result.bytes)}</p>
              <p className="mt-2 text-xs text-muted">
                For {durationText(result.seconds)} at {result.kbps.toLocaleString("en-US", { maximumFractionDigits: 1 })} kbps (
                {FORMAT_LABELS[result.inputs.format].split(" ")[0]})
              </p>
              <p className="mt-1 text-xs text-muted">
                {(result.bytes / 1_000_000).toFixed(2)} MB in decimal units · {Math.round(result.bytes).toLocaleString("en-US")} bytes
              </p>
            </>
          )}
        </div>
        <div className="rounded-xl border border-line p-4 text-xs leading-5 text-muted">
          <p className="flex items-center gap-1.5 font-semibold text-fg">
            <Info className="h-4 w-4 text-ember" aria-hidden="true" /> Calculation formula
          </p>
          <p className="mt-2 font-mono text-[11px] text-fg">File size (bytes) = bitrate (kbps) × 1000 × duration (s) ÷ 8</p>
          <p className="mt-1 font-mono text-[11px] text-fg">WAV bitrate = sample rate × bit depth × channels</p>
          <p className="mt-2">
            Results are shown in MB as reported by Windows (1 MB = 1,048,576 bytes). Real files may vary slightly because of
            metadata, cover art and variable-bitrate encoding.
          </p>
        </div>
      </div>
    </div>
  );
}
