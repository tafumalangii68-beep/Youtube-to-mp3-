import Link from "next/link";
import { BadgeCheck, Check, Clock, Gift, Zap } from "lucide-react";
import { Converter } from "@/components/tools/Converter";
import { Benefits, HowItWorks, SectionHeading, ToolsGrid } from "@/components/sections";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PostCard } from "@/components/blog/PostCard";
import { sortedPosts } from "@/lib/blog";
import {
  AudienceSection,
  FeaturesSection,
  FormatsSection,
  OwnVideosSection,
  QualitySection,
  TipsAndLegalSection,
  WhatIsSection,
  YtmpIntroSection,
  PlayerSection,
  YtmpFormatsSection,
  FreeNoWatermarkSection,
  KeywordGuideSection,
} from "@/components/HomeContent";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import { SiteImage } from "@/components/SiteImage";
import { images } from "@/lib/images";
import { homeFaqs } from "@/lib/faqs";
import { faqSchema, pageMetadata, webAppSchema } from "@/lib/seo";

const description =
  "Free YTMP3 converter: turn your own videos and audio into MP3 up to 320 kbps, WAV or OGG. A fast YT to MP3 converter with no watermark and no sign-up.";

export const metadata = pageMetadata({
  title: "YTMP3 Converter – YouTube to MP3 Converter (320 kbps, Free)",
  description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[webAppSchema("YouTube to MP3 Converter", description, "/"), faqSchema(homeFaqs)]} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#3f170b] pb-28 text-white">
        {/*
          Hero artwork. On phones it fills the background behind a dark overlay.
          From xl (1280px) up it is confined to the right part of the hero (max 1500px wide),
          so the illustration never slides behind the heading on very wide screens.
        */}
        <div className="absolute inset-y-0 right-0 w-full xl:w-[62%] 2xl:max-w-[1500px]">
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 62vw"
            className="object-cover object-[78%_center] xl:object-right"
          />
          {/* Blend the artwork's left edge into the hero colour */}
          <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-[#3f170b] to-transparent xl:block" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[#3f170b]/75 xl:hidden" />
        <div className="container-site relative flex min-h-[340px] items-center pt-10 md:min-h-[460px] md:pt-14 lg:min-h-[500px]">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-terra px-3 py-1 text-xs font-semibold shadow-cta">
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> YTMP3 · Free Online Audio Converter
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
              YouTube to MP3 Converter
            </h1>
            <p className="mt-4 max-w-lg text-[15px] leading-7 text-white/85 sm:text-base">
              Convert your videos and audio files to high-quality MP3 online. Fast, free, and easy to use — no software or
              account required.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
              <li className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-[#f6b27c]" aria-hidden="true" /> High Quality
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#f6b27c]" aria-hidden="true" /> Fast Conversion
              </li>
              <li className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-[#f6b27c]" aria-hidden="true" /> 100% Free
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Converter */}
      <section aria-label="Converter" className="container-site relative z-10 -mt-20">
        <Converter showYoutubeTab />
      </section>

      <Benefits />
      <YtmpIntroSection />
      <WhatIsSection />
      <ToolsGrid />
      <HowItWorks />
      <OwnVideosSection />
      <PlayerSection />
      <FormatsSection />
      <YtmpFormatsSection />
      <QualitySection />
      <KeywordGuideSection />

      {/* Why choose */}
      <section className="container-site py-12">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-peach to-beige p-6 sm:p-10 md:grid-cols-[1fr_1.3fr] dark:from-accent-soft dark:to-surface">
          <SiteImage name="why-use" className="rounded-2xl shadow-card" sizes="(max-width: 768px) 90vw, 480px" />
          <div>
            <h2 className="section-title">Why Use Our YouTube to MP3 Converter?</h2>
            <ul className="mt-5 space-y-2.5">
              {[
                "Simple and user-friendly interface",
                "High-quality MP3 conversion (up to 320 kbps)",
                "Works on all devices (Windows, Mac, Android, iOS)",
                "No software installation required",
                "Completely free to use",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-fg">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-ember" strokeWidth={3} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-6 text-muted">
              Conversion uses a proven LAME-based MP3 encoder running directly in your browser, so your files are{" "}
              <strong className="text-fg">never uploaded</strong> to any server. Not sure which quality to choose? Read our{" "}
              <Link href="/mp3-bitrate-guide" className="font-semibold text-ember hover:underline">
                MP3 bitrate guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <FreeNoWatermarkSection />
      <FeaturesSection />
      <AudienceSection />
      <TipsAndLegalSection />

      {/* Latest articles */}
      <section className="container-site py-12">
        <SectionHeading title="Latest from the Blog" subtitle="Practical guides to get the best sound from your audio files." />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sortedPosts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} as="h3" />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm">
          <Link href="/blog" className="font-semibold text-ember hover:underline">
            View all articles →
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="container-site py-12">
        <SectionHeading title="Frequently Asked Questions" subtitle="Find quick answers to common questions about our YouTube to MP3 converter." />
        <div className="mx-auto max-w-4xl">
          <FaqAccordion faqs={homeFaqs} compact />
          <p className="mt-4 text-center text-sm">
            <Link href="/faq" className="font-semibold text-ember hover:underline">
              See all questions →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
