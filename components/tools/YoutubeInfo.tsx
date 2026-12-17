"use client";

import Image from "next/image";
import { CircleAlert, Info, Link2 } from "lucide-react";
import { useState } from "react";

/** Extracts an 11-character YouTube video id from common URL shapes. */
function parseYoutubeId(input: string): string | null {
  try {
    const url = new URL(input.trim());
    const host = url.hostname.replace(/^www\.|^m\.|^music\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = url.pathname.slice(1).split("/")[0] ?? null;
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else {
        const m = url.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/?#]+)/);
        id = m?.[1] ?? null;
      }
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function YoutubeInfo({ onUseFile }: { onUseFile: () => void }) {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<{ id: string | null } | null>(null);

  return (
    <div className="grid gap-5 md:grid-cols-[1.25fr_1fr]">
      <div className="rounded-xl border border-line bg-surface-2 p-5">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
          <div className="text-sm leading-6 text-muted">
            <p className="font-display text-base font-semibold text-fg">We don’t download from YouTube</p>
            <p className="mt-1">
              YouTube’s Terms of Service don’t allow downloading content unless YouTube shows a download button or link,
              and most videos are protected by copyright. To respect creators, this site only converts files that are
              already on your device.
            </p>
            <p className="mt-3 font-semibold text-fg">Authorized ways to get the audio:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>
                <strong className="text-fg">Your own uploads:</strong> open YouTube Studio → Content → ⋮ → Download, then
                convert that MP4 here.
              </li>
              <li>
                <strong className="text-fg">YouTube Premium:</strong> use the official offline feature in the YouTube app.
              </li>
              <li>
                <strong className="text-fg">Licensed content:</strong> get the file directly from the creator or a source that
                grants you a license.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <form
        className="flex flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          setChecked({ id: parseYoutubeId(value) });
        }}
      >
        <label htmlFor="yt-url" className="field-label">
          Check a YouTube link
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Link2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="yt-url"
              type="url"
              inputMode="url"
              placeholder="https://www.youtube.com/watch?v=…"
              className="field pl-9"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setChecked(null);
              }}
            />
          </div>
          <button type="submit" className="btn-secondary text-sm">
            Check
          </button>
        </div>
        <p className="mt-1.5 text-xs text-muted">Shows the video’s thumbnail and your authorized options. Nothing is downloaded.</p>

        {checked && !checked.id && (
          <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-red-700 dark:text-red-300">
            <CircleAlert className="h-4 w-4" aria-hidden="true" /> That doesn’t look like a valid YouTube video link.
          </p>
        )}
        {checked?.id && (
          <div className="mt-3 overflow-hidden rounded-xl border border-line">
            <Image
              src={`https://i.ytimg.com/vi/${checked.id}/hqdefault.jpg`}
              alt="YouTube video thumbnail"
              width={480}
              height={360}
              className="aspect-video w-full object-cover"
              unoptimized
            />
            <p className="p-3 text-xs leading-5 text-muted">
              Video ID <code className="font-semibold text-fg">{checked.id}</code>. If this is your video, download the
              original from YouTube Studio and convert it with the file converter.
            </p>
          </div>
        )}

        <div className="mt-auto pt-4">
          <button type="button" onClick={onUseFile} className="btn-primary w-full">
            Go to file converter
          </button>
        </div>
      </form>
    </div>
  );
}
