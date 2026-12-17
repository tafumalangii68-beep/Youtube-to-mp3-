"use client";

import { Download, Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatTime } from "@/lib/audio/convert";

type Props = {
  src: string;
  fileName: string;
  meta: string;
  peaks: number[];
};

export function AudioPlayer({ src, fileName, meta, peaks }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setPlaying(false);
    setTime(0);
  }, [src]);

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void a.play().catch(() => setPlaying(false));
    else a.pause();
  }

  function seekTo(fraction: number) {
    const a = audioRef.current;
    if (!a || !duration) return;
    a.currentTime = Math.max(0, Math.min(1, fraction)) * duration;
    setTime(a.currentTime);
  }

  function onWaveKey(e: React.KeyboardEvent) {
    const a = audioRef.current;
    if (!a || !duration) return;
    if (e.key === "ArrowRight") seekTo((a.currentTime + 5) / duration);
    else if (e.key === "ArrowLeft") seekTo((a.currentTime - 5) / duration);
    else return;
    e.preventDefault();
  }

  const progress = duration ? time / duration : 0;

  return (
    <div className="rounded-2xl bg-gradient-to-r from-brown to-choco p-4 text-white shadow-card sm:p-5">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="hidden h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-terra to-ember shadow-cta sm:grid">
          <Music className="h-8 w-8" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display font-semibold">{fileName}</p>
          <p className="text-xs text-white/70">{meta}</p>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-terra text-white transition hover:brightness-110"
            >
              {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="ml-0.5 h-4 w-4" fill="currentColor" />}
            </button>
            <span className="w-[84px] shrink-0 text-xs tabular-nums text-white/80">
              {formatTime(time)} / {formatTime(duration)}
            </span>
            <div
              role="slider"
              tabIndex={0}
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(time)}
              aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
              onKeyDown={onWaveKey}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                seekTo((e.clientX - r.left) / r.width);
              }}
              className="flex h-9 min-w-0 flex-1 cursor-pointer items-center gap-[2px] rounded focus-visible:outline-2 focus-visible:outline-terra"
            >
              {peaks.map((p, i) => (
                <span
                  key={i}
                  className={`block min-w-px flex-1 rounded-full transition-colors ${i / peaks.length < progress ? "bg-terra" : "bg-white/35"}`}
                  style={{ height: `${Math.round(p * 100)}%` }}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute" : "Mute"}
              className="hidden shrink-0 text-white/80 hover:text-white sm:block"
            >
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <a href={src} download={fileName} className="btn-primary shrink-0 whitespace-nowrap">
          <Download className="h-4 w-4" aria-hidden="true" />
          Download {fileName.split(".").pop()?.toUpperCase()}
        </a>
      </div>
    </div>
  );
}
