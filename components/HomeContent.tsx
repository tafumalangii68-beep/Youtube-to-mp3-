import Link from "next/link";
import {
  ArrowRight,
  Car,
  Laptop,
  Music,
  Smartphone,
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
import { siteConfig } from "@/lib/site-config";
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
        Don’t own the video? Ask the creator for the audio file or use YouTube Premium’s official offline feature.{" "}
        <Link href="/blog/convert-your-own-youtube-videos-to-mp3" className="font-semibold text-ember hover:underline">
          Read the full step-by-step guide →
        </Link>
      </p>
      <p className="mt-2 text-center text-sm text-muted">
        Prefer lossless audio for editing? Use{" "}
        <Link href="/youtube-to-wav" className="font-semibold text-ember hover:underline">YouTube to WAV</Link> or the{" "}
        <Link href="/mp4-to-mp3" className="font-semibold text-ember hover:underline">MP4 to MP3 converter</Link>.
      </p>
    </section>
  );
}

/* ---------- Supported formats ---------- */
const formats: { name: string; kind: "Video" | "Audio"; text: string; href: string }[] = [
  { name: "MP4", kind: "Video", text: "Most common video format from phones, cameras and YouTube Studio.", href: "/mp4-to-mp3" },
  { name: "MOV", kind: "Video", text: "Apple QuickTime videos from iPhone and Mac.", href: "/mp4-to-mp3" },
  { name: "WEBM", kind: "Video", text: "Web videos and screen recordings.", href: "/audio-converter" },
  { name: "WAV", kind: "Audio", text: "Uncompressed studio recordings.", href: "/wav-to-mp3" },
  { name: "M4A", kind: "Audio", text: "Apple audio, Voice Memos and iTunes.", href: "/m4a-to-mp3" },
  { name: "AAC", kind: "Audio", text: "Efficient lossy audio used by many apps.", href: "/m4a-to-mp3" },
  { name: "FLAC", kind: "Audio", text: "Lossless audio for archiving.", href: "/audio-converter" },
  { name: "OGG / OPUS", kind: "Audio", text: "Open formats used in games and voice apps.", href: "/mp3-to-ogg" },
];

export function FormatsSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading title="Supported File Formats" subtitle="Convert almost any video or audio file your browser can play into MP3 or WAV." />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {formats.map((f) => (
          <li key={f.name}>
            <Link href={f.href} className="card group block h-full p-4 transition hover:-translate-y-0.5 hover:border-terra">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-lg font-extrabold text-brown dark:text-terra">{f.name}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold text-white ${f.kind === "Video" ? "bg-ember" : "bg-olive"}`}
              >
                {f.kind}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-5 text-muted">{f.text}</p>
            </Link>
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
          <h2 className="section-title">YouTube to MP3 in 320 kbps – Choose the Right Quality</h2>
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
const features: { icon: LucideIcon; title: string; text: string; href?: string }[] = [
  { icon: Headphones, title: "Up to 320 kbps", text: "Studio-grade MP3 encoding with eight bitrate options from 32 to 320 kbps.", href: "/mp3-bitrate-guide" },
  { icon: ShieldCheck, title: "100% Private", text: "Files are processed on your device and never uploaded to any server.", href: "/privacy-policy" },
  { icon: AudioLines, title: "Waveform Preview", text: "Listen to your MP3 and scrub through the waveform before downloading." },
  { icon: Sparkles, title: "MP3 or WAV Output", text: "Choose compressed MP3 for sharing or lossless WAV for editing.", href: "/audio-converter" },
  { icon: MonitorSmartphone, title: "Any Device", text: "Works in Chrome, Edge, Firefox and Safari on desktop, Android and iPhone." },
  { icon: Moon, title: "Light & Dark Mode", text: "Easy on the eyes day or night, with a fully accessible keyboard-friendly UI." },
];

export function FeaturesSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading title="Key Features of Our MP3 Converter" subtitle="Everything you need to convert audio quickly, safely and in great quality." />
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <Link href="/audio-converter" className="card group block overflow-hidden transition hover:border-terra">
          <SiteImage name="devices" sizes="(max-width: 640px) 90vw, 560px" className="aspect-[16/9] object-cover" />
          <span className="block p-4 text-sm text-muted">
            <strong className="text-fg group-hover:text-ember">Works everywhere</strong> — Windows, Mac, Android and iPhone, right in your browser.
          </span>
        </Link>
        <Link href="/privacy-policy" className="card group block overflow-hidden transition hover:border-terra">
          <SiteImage name="privacy" sizes="(max-width: 640px) 90vw, 560px" className="aspect-[16/9] object-cover" />
          <span className="block p-4 text-sm text-muted">
            <strong className="text-fg group-hover:text-ember">Private by design</strong> — your files are converted on your device and never uploaded.
          </span>
        </Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text, href }) => {
          const inner = (
            <>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-ember">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <span>
              <h3 className="font-display font-bold text-fg group-hover:text-ember">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
            </span>
            </>
          );
          return (
            <li key={title}>
              {href ? (
                <Link href={href} className="card group flex h-full gap-4 p-5 transition hover:-translate-y-0.5 hover:border-terra">{inner}</Link>
              ) : (
                <div className="card flex h-full gap-4 p-5">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- Who it's for ---------- */
const audiences: { image: ImageName; title: string; text: string; href: string; cta: string }[] = [
  { image: "audience-creators", title: "Content Creators", text: "Turn your YouTube videos into podcast episodes, audiograms and audio clips.", href: "/blog/convert-your-own-youtube-videos-to-mp3", cta: "Creator guide" },
  { image: "audience-podcasters", title: "Podcasters", text: "Export recordings to compact MP3 files that every podcast host accepts.", href: "/audio-compressor", cta: "Audio Compressor" },
  { image: "audience-students", title: "Students & Teachers", text: "Convert recorded lectures and lessons into audio for revision on the go.", href: "/blog/convert-iphone-voice-memos-to-mp3", cta: "Voice memo guide" },
  { image: "audience-professionals", title: "Professionals", text: "Save meeting and webinar recordings as lightweight audio for notes and sharing.", href: "/audio-merger", cta: "Audio Merger" },
];

export function AudienceSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading title="Who Is This Converter For?" subtitle="Built for anyone who works with their own audio and video files." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map(({ image, title, text, href, cta }) => (
          <li key={title}>
            <Link href={href} className="card group block h-full overflow-hidden text-center transition hover:-translate-y-0.5 hover:border-terra">
            <SiteImage name={image} sizes="(max-width: 640px) 90vw, 280px" className="aspect-[4/3] object-cover" />
            <div className="p-5">
              <h3 className="font-display font-bold text-fg group-hover:text-ember">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ember">
                {cta} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Tips + legality ---------- */
export function TipsAndLegalSection() {
  const link = "font-semibold text-ember hover:underline";
  const tips: { key: string; node: React.ReactNode }[] = [
    { key: "source", node: "Start from the highest-quality source file you have." },
    { key: "bitrate", node: <>Match the bitrate to your content: 320 kbps for music, 96–128 kbps for speech — see the <Link href="/mp3-bitrate-guide" className={link}>bitrate guide</Link>.</> },
    { key: "original", node: "Keep your original file — every MP3 encode loses a little detail." },
    { key: "size", node: <>Check the result size first with the <Link href="/audio-file-size-calculator" className={link}>file size calculator</Link>, and shrink big files with the <Link href="/audio-compressor" className={link}>audio compressor</Link>.</> },
    { key: "wav", node: <>For editing, export <Link href="/youtube-to-wav" className={link}>WAV</Link> first and convert to MP3 only at the end.</> },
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
              <li key={t.key} className="flex gap-3 text-[15px] leading-6 text-muted">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-bold text-ember">{i + 1}</span>
                <span>{t.node}</span>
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

/* ---------- YTMP3 converter intro (keywords: ytmp3 converter, yt to mp3, yt mp3 converter) ---------- */
export function YtmpIntroSection() {
  const points = [
    { title: "YT to MP3 in seconds", text: "Drop a video from your own channel or device and get an MP3 almost instantly." },
    { title: "Up to 320 kbps", text: "Pick 320, 256, 192, 128 or 64 kbps — from studio quality to tiny voice files." },
    { title: "Runs in your browser", text: "No app, no extension, no upload. Works on Windows, Mac, Android and iPhone." },
  ];
  return (
    <section className="container-site py-12">
      <div className="card overflow-hidden">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-xs font-bold tracking-widest text-ember uppercase">YTMP3 Converter</p>
            <h2 className="section-title mt-2">YTMP3 – A Fast and Free YT to MP3 Converter</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-7 text-muted">
              <p>
                <strong className="text-fg">YTMP3 Converter</strong> is a simple <strong className="text-fg">YT to MP3 converter</strong>{" "}
                for the video and audio files on your device. Use it to turn your own YouTube uploads, screen recordings,
                lectures or phone videos into clean MP3 audio you can play anywhere.
              </p>
              <p>
                Unlike many “YouTube MP3” sites, YTMP3 never asks you to paste a link and never downloads videos from YouTube.
                Everything happens on your own computer or phone, so your files stay private and you stay within YouTube’s rules.
                Creators can get their original video from YouTube Studio —{" "}
                <Link href="/blog/convert-your-own-youtube-videos-to-mp3" className="font-semibold text-ember hover:underline">
                  here’s how
                </Link>
                .
              </p>
            </div>
          </div>
          <ul className="grid gap-3 self-center">
            {points.map((p, i) => (
              <li key={p.title} className="flex gap-4 rounded-xl bg-accent-soft p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-b from-terra to-ember font-display font-bold text-white">
                  {i + 1}
                </span>
                <span>
                  <h3 className="font-display font-bold text-fg">{p.title}</h3>
                  <p className="mt-0.5 text-sm leading-6 text-muted">{p.text}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- YouTube to MP3 player (keywords: ytmp3 player converter, youtube to mp3 player online free) ---------- */
const devices: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Smartphone, title: "Phones", text: "Android and iPhone play MP3 in any music or file app." },
  { icon: Car, title: "Car stereos", text: "Copy MP3s to a USB stick — virtually every car stereo reads them." },
  { icon: Headphones, title: "MP3 players", text: "Classic MP3 players, smartwatches and Bluetooth speakers." },
  { icon: Laptop, title: "Computers", text: "Windows Media Player, VLC, iTunes and every web browser." },
];

export function PlayerSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading
        title="YouTube to MP3 Player Converter"
        subtitle="Convert your videos into MP3 files that play on any MP3 player — and listen to them right here before you download."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-b from-terra to-ember text-white">
              <Music className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-fg">Built-in online MP3 player</h3>
          </div>
          <p className="mt-4 text-[15px] leading-7 text-muted">
            Every file you convert opens in our free online player. Press play, scrub through the waveform and check the sound
            before you save it — no extra app needed. It is the quickest way to make sure your YouTube to MP3 conversion sounds
            exactly right.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-fg">
            {["Play and pause with one click", "Waveform you can click to jump to any moment", "Shows bitrate, file size and length"].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" strokeWidth={3} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {devices.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card flex gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-ember">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <h3 className="font-display font-bold text-fg">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-5 text-center text-sm text-muted">
        Short on space? Shrink files for small MP3 players with the{" "}
        <Link href="/audio-compressor" className="font-semibold text-ember hover:underline">
          audio compressor
        </Link>
        .
      </p>
    </section>
  );
}

/* ---------- YTMP3 formats (keywords: ytmp3 youtube to wav, ytmp3 ogg, youtube convert mp4 to mp3) ---------- */
const ytmpFormats = [
  { href: "/youtube-to-wav", title: "YouTube to WAV", text: "Lossless WAV audio from your own videos — perfect for editing.", badge: "Lossless" },
  { href: "/mp4-to-mp3", title: "MP4 to MP3", text: "Pull the soundtrack out of any MP4 video file in seconds.", badge: "Video" },
  { href: "/mp3-to-ogg", title: "MP3 to OGG", text: "Smaller OGG Opus files with great quality for the web.", badge: "Small" },
  { href: "/m4a-to-mp3", title: "M4A to MP3", text: "Turn iPhone voice memos and Apple audio into MP3.", badge: "Apple" },
];

export function YtmpFormatsSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading title="More Than YouTube to MP3: WAV, OGG & MP4" subtitle="YTMP3 also converts to other formats when MP3 isn’t the right fit." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ytmpFormats.map((f) => (
          <li key={f.href}>
            <Link href={f.href} className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-terra">
              <span className="w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-ember">{f.badge}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-fg group-hover:text-ember">{f.title}</h3>
              <p className="mt-1 flex-1 text-sm leading-6 text-muted">{f.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ember">
                Open tool <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Free, no watermark (keywords: ytmp3 no watermark, youtube to mp3 free online, youtube to audio) ---------- */
export function FreeNoWatermarkSection() {
  const rows = [
    ["Price", "100% free — every tool, every time"],
    ["Watermark", "None. Your MP3 contains only your audio"],
    ["Sign-up", "Not needed — just open the page and convert"],
    ["Limits", `No daily limit; files up to ${siteConfig.maxFileSizeMB} MB`],
    ["Privacy", "Files never leave your device"],
    ["Output", "MP3 (32–320 kbps), WAV or OGG audio"],
  ];
  return (
    <section className="container-site py-12">
      <div className="grid items-center gap-8 rounded-3xl bg-gradient-to-br from-peach to-beige p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] dark:from-accent-soft dark:to-surface">
        <div>
          <h2 className="section-title">Free YouTube to MP3 Online – No Watermark, No Sign-up</h2>
          <p className="mt-4 text-[15px] leading-7 text-muted">
            Looking for a YouTube to audio converter that is genuinely free? YTMP3 has no hidden fees, no watermark, no audio ads
            inserted into your file and no account to create. Convert the sound from your videos to MP3 as often as you like.
          </p>
          <p className="mt-3 text-sm text-muted">
            Questions? See the{" "}
            <Link href="/faq" className="font-semibold text-ember hover:underline">
              YTMP3 FAQ
            </Link>
            .
          </p>
        </div>
        <dl className="card divide-y divide-line overflow-hidden">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-start justify-between gap-4 px-5 py-3 text-sm">
              <dt className="font-semibold text-fg">{k}</dt>
              <dd className="text-right text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- Ranking-keyword guide (from Search Console queries) ---------- */
const keywordBlocks: { title: string; body: React.ReactNode }[] = [
  {
    title: "YTMP3 Player Converter – Convert and Play in One Place",
    body: (
      <>
        YTMP3 is a <strong className="text-fg">YouTube to MP3 player converter</strong>: convert your file, then play the MP3
        right away in the built-in YTMP3 player. Preview the sound, jump through the waveform and download only when it sounds
        right. It works the same for <strong className="text-fg">YTMP3 player MP3</strong> and MP4 files — drop in an MP4 video
        and the player opens the extracted audio.
      </>
    ),
  },
  {
    title: "YouTube to MP3 in 320 kbps, 128 kbps or 64 kbps",
    body: (
      <>
        Choose <strong className="text-fg">YTMP3 320 kbps</strong> for the highest MP3 quality, 192–256 kbps for everyday
        music, <strong className="text-fg">YouTube to MP3 128 kbps</strong> for smaller files, or 64 and 32 kbps for speech and
        podcasts. Not sure which to pick? Read the{" "}
        <Link href="/mp3-bitrate-guide" className="font-semibold text-ember hover:underline">
          MP3 bitrate guide
        </Link>
        .
      </>
    ),
  },
  {
    title: "YT to MP3 Converter for Music, Lectures and Long Videos",
    body: (
      <>
        Use the <strong className="text-fg">YT to MP3 converter</strong> for your own music videos, lectures, interviews and
        podcasts. Longer recordings work too, as long as the file is under {siteConfig.maxFileSizeMB} MB — for very long videos a
        computer with plenty of memory converts most reliably.
      </>
    ),
  },
  {
    title: "YouTube to MP3 Converter or WAV – Your Choice",
    body: (
      <>
        Need lossless audio instead? Switch the output to WAV, or use the dedicated{" "}
        <Link href="/youtube-to-wav" className="font-semibold text-ember hover:underline">
          YouTube to WAV converter
        </Link>
        . Turn a <strong className="text-fg">YouTube video to audio</strong> in MP3, WAV or{" "}
        <Link href="/mp3-to-ogg" className="font-semibold text-ember hover:underline">
          OGG
        </Link>{" "}
        — whatever your player or editor needs.
      </>
    ),
  },
  {
    title: "Free YouTube MP3 Converter – No Ads in Your Files",
    body: (
      <>
        This <strong className="text-fg">YouTube to MP3 converter is free</strong> with no sign-up. YTMP3 never adds ads,
        jingles or watermarks to your audio — the MP3 you download contains only your sound. Convert as many files as you like
        on any phone, tablet or computer.
      </>
    ),
  },
  {
    title: "How YTMP3 Works With YouTube",
    body: (
      <>
        YTMP3 converts files that are already on your device, so it does not download videos from YouTube links. If it’s your
        own video, download the original from YouTube Studio first —{" "}
        <Link href="/blog/convert-your-own-youtube-videos-to-mp3" className="font-semibold text-ember hover:underline">
          see the step-by-step guide
        </Link>{" "}
        — then convert it here to MP3.
      </>
    ),
  },
];

export function KeywordGuideSection() {
  return (
    <section className="container-site py-12">
      <SectionHeading
        title="YTMP3 – YouTube to MP3 Converter Online Free"
        subtitle="Everything the YTMP3 converter can do, from 320 kbps MP3 to the built-in MP3 player."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {keywordBlocks.map((b) => (
          <article key={b.title} className="card p-6">
            <h3 className="font-display text-lg font-bold text-fg">{b.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted">{b.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
