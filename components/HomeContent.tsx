import Link from "next/link";
import {
  AudioLines,
  BookOpen,
  Check,
  Gauge,
  Headphones,
  Lightbulb,
  MonitorSmartphone,
  Moon,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { SiteImage } from "./SiteImage";
import type { ImageName } from "@/lib/images";
import { SectionHeading } from "./sections";

/* ---------- What is a YouTube to MP3 converter ---------- */
export function WhatIsSection() {
  return (
    <section className="container-site py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-6 sm:p-8">
          <h2 className="section-title">What Is a YouTube to MP3 Converter?</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-7 text-muted">
            <p>
              A YouTube to MP3 converter turns the soundtrack of a video into an <strong className="text-fg">MP3 audio file</strong>{" "}
              you can play on any phone, computer, car stereo or music player. MP3 files are far smaller than videos, so they
              are ideal for listening offline, building playlists or sharing recordings.
            </p>
            <p>
              Our converter works with the <strong className="text-fg">video and audio files on your own device</strong> — such as
              an MP4 you downloaded from your own YouTube Studio, a screen recording, or a clip from your phone. It extracts the
              audio and encodes it as a high-quality MP3 in seconds.
            </p>
            <p>
              It is a completely <strong className="text-fg">free MP3 converter</strong>: no sign-up, no watermarks, no daily
              limits and no software to install. Need a different format? Try{" "}
              <Link href="/youtube-to-wav" className="font-semibold text-ember hover:underline">YouTube to WAV</Link>,{" "}
              <Link href="/mp3-to-ogg" className="font-semibold text-ember hover:underline">MP3 to OGG</Link> or the{" "}
              <Link href="/audio-compressor" className="font-semibold text-ember hover:underline">audio compressor</Link>.
            </p>
          </div>
        </div>
        <div className="card p-6 sm:p-8">
          <h2 className="section-title">Why Convert Video to MP3?</h2>
          <ul className="mt-4 space-y-3">
            {[
              ["Save storage space", "A 10-minute HD video can be 500 MB+. The same audio as a 192 kbps MP3 is around 14 MB."],
              ["Listen anywhere", "MP3 plays on every device without a video player or internet connection."],
              ["Repurpose your content", "Turn your own videos, webinars or vlogs into podcast episodes and audio clips."],
              ["Study on the go", "Convert lectures and tutorials you recorded into audio for commuting or exercise."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-ember" strokeWidth={3} aria-hidden="true" />
                <span className="text-[15px] leading-6 text-muted">
                  <strong className="block text-fg">{t}</strong>
                  {d}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- How to get audio from your own YouTube videos ---------- */
export function OwnVideosSection() {
  const steps = [
    { title: "Open YouTube Studio", text: "Sign in at studio.youtube.com and go to Content to see your uploaded videos." },
    { title: "Download your video", text: "Hover a video, click the ⋮ (Options) menu and choose Download to save the MP4." },
    { title: "Convert to MP3 here", text: "Drop the MP4 into the converter above, pick a bitrate and click Convert to MP3." },
    { title: "Save & share", text: "Preview the result and download your MP3 — ready for podcasts, playlists or archives." },
  ];
  return (
    <section className="container-site py-12">
      <SectionHeading
        title="How to Convert Your Own YouTube Videos to MP3"
        subtitle="Creators can legally get the audio from videos they uploaded in four quick steps."
      />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="card relative p-5 pt-7">
            <span className="absolute -top-4 left-5 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-terra to-ember font-display font-bold text-white shadow-cta">
              {i + 1}
            </span>
            <h3 className="font-display font-bold text-fg">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-center text-sm text-muted">
        Don’t own the video? Ask the creator for the audio file or use YouTube Premium’s official offline feature.
      </p>
    </section>
  );
}

/* ---------- Supported formats ---------- */
const formats: { name: string; kind: "Video" | "Audio"; text: string }[] = [
  { name: "MP4", kind: "Video", text: "Most common video format from phones, cameras and YouTube Studio." },
  { name: "MOV", kind: "Video", text: "Apple QuickTime videos from iPhone and Mac." },
  { name: "WEBM", kind: "Video", text: "Web videos and screen recordings." },
  { name: "WAV", kind: "Audio", text: "Uncompressed studio recordings." },
  { name: "M4A", kind: "Audio", text: "Apple audio, Voice Memos and iTunes." },
  { name: "AAC", kind: "Audio", text: "Efficient lossy audio used by many apps." },
  { name: "FLAC", kind: "Audio", text: "Lossless audio for archiving." },
  { name: "OGG / OPUS", kind: "Audio", text: "Open formats used in games and voice apps." },
];

export function FormatsSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading title="Supported File Formats" subtitle="Convert almost any video or audio file your browser can play into MP3 or WAV." />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {formats.map((f) => (
          <li key={f.name} className="card p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-lg font-extrabold text-brown dark:text-terra">{f.name}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold text-white ${f.kind === "Video" ? "bg-ember" : "bg-olive"}`}
              >
                {f.kind}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-5 text-muted">{f.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center text-sm text-muted">
        Learn the differences in our <Link href="/audio-formats-explained" className="font-semibold text-ember hover:underline">audio formats guide</Link>.
      </p>
    </section>
  );
}

/* ---------- Choosing quality ---------- */
const qualities = [
  { kbps: "320 kbps", label: "Best", use: "Music & masters", mb: "2.4 MB/min", width: "100%" },
  { kbps: "256 kbps", label: "High", use: "Music libraries", mb: "1.9 MB/min", width: "80%" },
  { kbps: "192 kbps", label: "Better", use: "Everyday listening", mb: "1.4 MB/min", width: "60%" },
  { kbps: "128 kbps", label: "Good", use: "Casual & background", mb: "1.0 MB/min", width: "40%" },
  { kbps: "96 kbps", label: "Basic", use: "Podcasts & speech", mb: "0.7 MB/min", width: "30%" },
];

export function QualitySection() {
  return (
    <section className="container-site py-12">
      <div className="card grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="section-title">Choose the Right MP3 Quality</h2>
          <p className="mt-4 text-[15px] leading-7 text-muted">
            Bitrate decides how much detail your MP3 keeps — and how big the file is. For music, choose{" "}
            <strong className="text-fg">256 or 320 kbps</strong>. For podcasts, lectures and voice notes,{" "}
            <strong className="text-fg">96–128 kbps</strong> sounds clear and saves space.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-muted">
            Tip: never pick a higher bitrate than your source. It only makes the file bigger, not better.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/mp3-bitrate-guide" className="btn-secondary text-sm">
              <BookOpen className="h-4 w-4" aria-hidden="true" /> Read the bitrate guide
            </Link>
            <Link href="/audio-file-size-calculator" className="btn-secondary text-sm">
              <Gauge className="h-4 w-4" aria-hidden="true" /> Estimate file size
            </Link>
          </div>
        </div>
        <ul className="space-y-3" aria-label="MP3 bitrate comparison">
          {qualities.map((q) => (
            <li key={q.kbps}>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                <span className="font-semibold text-fg">
                  {q.kbps} <span className="font-normal text-muted">· {q.label}</span>
                </span>
                <span className="text-xs text-muted">
                  {q.use} · {q.mb}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-bg-soft">
                <div className="h-full rounded-full bg-gradient-to-r from-terra to-ember" style={{ width: q.width }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Key features ---------- */
const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Headphones, title: "Up to 320 kbps", text: "Studio-grade MP3 encoding with eight bitrate options from 32 to 320 kbps." },
  { icon: ShieldCheck, title: "100% Private", text: "Files are processed on your device and never uploaded to any server." },
  { icon: AudioLines, title: "Waveform Preview", text: "Listen to your MP3 and scrub through the waveform before downloading." },
  { icon: Sparkles, title: "MP3 or WAV Output", text: "Choose compressed MP3 for sharing or lossless WAV for editing." },
  { icon: MonitorSmartphone, title: "Any Device", text: "Works in Chrome, Edge, Firefox and Safari on desktop, Android and iPhone." },
  { icon: Moon, title: "Light & Dark Mode", text: "Easy on the eyes day or night, with a fully accessible keyboard-friendly UI." },
];

export function FeaturesSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading title="Key Features of Our MP3 Converter" subtitle="Everything you need to convert audio quickly, safely and in great quality." />
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <figure className="card overflow-hidden">
          <SiteImage name="devices" sizes="(max-width: 640px) 90vw, 560px" className="aspect-[16/9] object-cover" />
          <figcaption className="p-4 text-sm text-muted">
            <strong className="text-fg">Works everywhere</strong> — Windows, Mac, Android and iPhone, right in your browser.
          </figcaption>
        </figure>
        <figure className="card overflow-hidden">
          <SiteImage name="privacy" sizes="(max-width: 640px) 90vw, 560px" className="aspect-[16/9] object-cover" />
          <figcaption className="p-4 text-sm text-muted">
            <strong className="text-fg">Private by design</strong> — your files are converted on your device and never uploaded.
          </figcaption>
        </figure>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <li key={title} className="card flex gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-ember">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <span>
              <h3 className="font-display font-bold text-fg">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Who it's for ---------- */
const audiences: { image: ImageName; title: string; text: string }[] = [
  { image: "audience-creators", title: "Content Creators", text: "Turn your YouTube videos into podcast episodes, audiograms and audio clips." },
  { image: "audience-podcasters", title: "Podcasters", text: "Export recordings to compact MP3 files that every podcast host accepts." },
  { image: "audience-students", title: "Students & Teachers", text: "Convert recorded lectures and lessons into audio for revision on the go." },
  { image: "audience-professionals", title: "Professionals", text: "Save meeting and webinar recordings as lightweight audio for notes and sharing." },
];

export function AudienceSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading title="Who Is This Converter For?" subtitle="Built for anyone who works with their own audio and video files." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map(({ image, title, text }) => (
          <li key={title} className="card overflow-hidden text-center">
            <SiteImage name={image} sizes="(max-width: 640px) 90vw, 280px" className="aspect-[4/3] object-cover" />
            <div className="p-5">
              <h3 className="font-display font-bold text-fg">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Tips + legality ---------- */
export function TipsAndLegalSection() {
  const tips = [
    "Start from the highest-quality source file you have.",
    "Match the bitrate to your content: 320 kbps for music, 96–128 kbps for speech.",
    "Keep your original file — every MP3 encode loses a little detail.",
    "Use descriptive file names so your MP3s are easy to find later.",
    "For editing, export WAV first and convert to MP3 only at the end.",
  ];
  return (
    <section className="container-site py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Lightbulb className="h-7 w-7 text-ember" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-fg sm:text-2xl">Tips for the Best Audio Quality</h2>
          </div>
          <ol className="mt-4 space-y-2.5">
            {tips.map((t, i) => (
              <li key={t} className="flex gap-3 text-[15px] leading-6 text-muted">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-bold text-ember">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Scale className="h-7 w-7 text-ember" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-fg sm:text-2xl">Is It Legal to Convert YouTube to MP3?</h2>
          </div>
          <p className="mt-4 text-[15px] leading-7 text-muted">
            Converting a file is legal when <strong className="text-fg">you own it or have permission</strong>. Downloading other
            people’s videos from YouTube without a download option breaks YouTube’s Terms of Service and may infringe copyright.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              [true, "Videos you created and uploaded yourself"],
              [true, "Royalty-free or Creative Commons content (follow the license)"],
              [true, "Files the creator sent or licensed to you"],
              [false, "Music videos and copyrighted content you don’t own"],
              [false, "DRM-protected or paid streaming content"],
            ].map(([allowed, text]) => (
              <li key={String(text)} className="flex items-start gap-2.5 text-muted">
                {allowed ? (
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-olive" strokeWidth={3} aria-label="Allowed" />
                ) : (
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" strokeWidth={3} aria-label="Not allowed" />
                )}
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link href="/copyright-policy" className="font-semibold text-ember hover:underline">
              Read our copyright policy →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
