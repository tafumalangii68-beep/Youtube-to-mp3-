import Link from "next/link";
import {
  ArrowRight,
  AudioWaveform,
  Calculator,
  Combine,
  FileAudio,
  Minimize2,
  FileMusic,
  FileVideo,
  Infinity as InfinityIcon,
  Monitor,
  Music,
  RefreshCw,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SiteImage } from "./SiteImage";
import type { ImageName } from "@/lib/images";

export function SectionHeading({ title, subtitle, as: Tag = "h2" }: { title: string; subtitle?: string; as?: "h2" | "h3" }) {
  return (
    <div className="mb-8 text-center">
      <Tag className="section-title">{title}</Tag>
      {subtitle && <p className="mx-auto mt-2 max-w-2xl text-sm text-muted sm:text-base">{subtitle}</p>}
    </div>
  );
}

const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: InfinityIcon, title: "No Limits", text: "Convert files anytime" },
  { icon: ShieldCheck, title: "Your Privacy", text: "Files processed in your browser" },
  { icon: Zap, title: "Fast & Reliable", text: "Get your MP3 in seconds" },
  { icon: Monitor, title: "Works Everywhere", text: "PC, Mobile, and Tablet" },
];

export function Benefits() {
  return (
    <section aria-label="Benefits" className="container-site py-12">
      <ul className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-line">
        {benefits.map(({ icon: Icon, title, text }) => (
          <li key={title} className="px-3 text-center">
            <Icon className="mx-auto h-9 w-9 text-ember" strokeWidth={1.6} aria-hidden="true" />
            <h3 className="mt-3 font-display font-bold text-fg">{title}</h3>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

type Tool = { href: string; title: string; text: string; icon: LucideIcon; color: string };

export const tools: Tool[] = [
  { href: "/mp4-to-mp3", title: "MP4 to MP3", text: "Extract audio from MP4 videos and save as MP3.", icon: FileVideo, color: "from-terra to-ember" },
  { href: "/wav-to-mp3", title: "WAV to MP3", text: "Convert WAV audio files to high-quality MP3.", icon: Music, color: "from-[#9b9d5c] to-olive" },
  { href: "/m4a-to-mp3", title: "M4A to MP3", text: "Change M4A (Apple Audio) to MP3 easily.", icon: FileMusic, color: "from-terra to-ember" },
  { href: "/audio-converter", title: "Audio Converter", text: "Convert between MP3, WAV and many input formats.", icon: RefreshCw, color: "from-[#d1573a] to-[#a83a22]" },
  { href: "/audio-compressor", title: "Audio Compressor", text: "Reduce audio file size with lower bitrate or mono.", icon: Minimize2, color: "from-brown to-choco" },
  { href: "/audio-merger", title: "Audio Merger", text: "Join multiple audio files into one track.", icon: Combine, color: "from-terra to-ember" },
  { href: "/mp3-to-ogg", title: "MP3 to OGG", text: "Convert MP3 to OGG Opus for smaller files.", icon: FileAudio, color: "from-[#9b9d5c] to-olive" },
  { href: "/audio-file-size-calculator", title: "Audio File Size Calculator", text: "Estimate the file size of an audio file.", icon: Calculator, color: "from-[#e89a4c] to-terra" },
  { href: "/mp3-bitrate-guide", title: "MP3 Bitrate Guide", text: "Learn about MP3 bitrates and choose the right quality.", icon: AudioWaveform, color: "from-[#9b9d5c] to-olive" },
];

export function ToolsGrid({ exclude, title = "Other Audio Tools", subtitle = "More free online tools to convert and work with your audio files." }: {
  exclude?: string;
  title?: string;
  subtitle?: string;
}) {
  const list = tools.filter((t) => t.href !== exclude);
  return (
    <section className="container-site py-12">
      <SectionHeading title={title} subtitle={subtitle} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(({ href, title, text, icon: Icon, color }) => (
          <li key={href}>
            <Link href={href} className="card group flex h-full gap-4 p-5 transition hover:-translate-y-0.5 hover:border-terra">
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-b ${color} text-white shadow`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="flex items-start justify-between gap-2">
                  <span className="font-display font-bold text-fg">{title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ember transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
                <span className="mt-1 block text-sm text-muted">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export type Step = { title: string; text: string };

const stepImages: ImageName[] = ["step-upload", "step-settings", "step-download"];

export function HowItWorks({
  title = "How It Works",
  subtitle = "Convert your audio to MP3 in just three simple steps.",
  steps = [
    { title: "1. Upload a File", text: "Choose a video or audio file from your device." },
    { title: "2. Set Options", text: "Choose MP3 and your preferred audio quality." },
    { title: "3. Convert & Download", text: "Click convert and save your MP3 file instantly." },
  ],
}: {
  title?: string;
  subtitle?: string;
  steps?: Step[];
}) {
  return (
    <section className="container-site py-12">
      <SectionHeading title={title} subtitle={subtitle} />
      <ol className="grid gap-8 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-start">
        {steps.map((s, i) => {
          const image = stepImages[i] ?? "step-download";
          return [
            <li key={s.title} className="text-center">
              <span className="mx-auto block h-28 w-28 overflow-hidden rounded-full bg-peach shadow-card ring-4 ring-surface">
                <SiteImage name={image} decorative sizes="112px" className="h-full object-cover" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-fg">{s.title}</h3>
              <p className="mx-auto mt-1 max-w-[16rem] text-sm text-muted">{s.text}</p>
            </li>,
            i < steps.length - 1 && (
              <li key={`arrow-${i}`} aria-hidden="true" className="hidden pt-10 md:block">
                <ArrowRight className="h-8 w-8 text-terra" />
              </li>
            ),
          ];
        })}
      </ol>
    </section>
  );
}
