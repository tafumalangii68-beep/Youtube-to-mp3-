import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading, ToolsGrid } from "@/components/sections";
import { FileSizeCalculator } from "@/components/tools/FileSizeCalculator";
import { faqSchema, pageMetadata, webAppSchema } from "@/lib/seo";
import { HeroImage } from "@/components/SiteImage";

const path = "/audio-file-size-calculator";
const description =
  "Estimate the file size of an MP3, AAC, OGG or WAV file from its duration and bitrate. Free audio file size calculator with formula and examples.";

export const metadata = pageMetadata({ title: "Audio File Size Calculator – MP3 & WAV Size Estimator", description, path });

const faqs = [
  { q: "How big is a 3-minute MP3?", a: "At 128 kbps about 2.7 MiB; at 192 kbps about 4.1 MiB; at 320 kbps about 6.9 MiB." },
  { q: "Why is my real file slightly different?", a: "Files also contain metadata such as ID3 tags and cover art, and variable-bitrate (VBR) files change bitrate throughout the track." },
  { q: "Why are there two MB values?", a: "Windows reports sizes in binary megabytes (1 MB = 1,048,576 bytes), while macOS and storage makers use decimal megabytes (1,000,000 bytes). We show both." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={[webAppSchema("Audio File Size Calculator", description, path), faqSchema(faqs)]} />
      <PageHero
        crumbs={[{ label: "Audio File Size Calculator", href: path }]}
        title="Audio File Size Calculator"
        intro={<p>Estimate the file size of an audio file based on its duration, bitrate, and format.</p>}
        illustration={<HeroImage name="calculator" />}
      />
      <div className="container-site pt-8">
        <FileSizeCalculator />
      </div>
      <section className="container-site mt-10">
        <div className="card prose-site p-6 sm:p-8">
          <h2 className="!mt-0">How file size estimation works</h2>
          <p>
            For constant-bitrate audio, the size is simply <strong>bitrate × duration</strong>. Bitrate is measured in kilobits
            per second, so we multiply by 1,000 to get bits and divide by 8 to get bytes.
          </p>
          <p><strong>Example:</strong> 3 min 45 s at 320 kbps → 320 × 1000 × 225 ÷ 8 = 9,000,000 bytes ≈ 8.58 MB (Windows) or 9.00 MB (decimal).</p>
          <h3>Uncompressed WAV</h3>
          <p>
            For WAV, the bitrate comes from the sample rate, bit depth and number of channels. CD quality is 44,100 × 16 × 2 =
            1,411.2 kbps, or about 10 MB per minute.
          </p>
          <p>
            Not sure which bitrate to choose? Read the <Link href="/mp3-bitrate-guide">MP3 bitrate guide</Link>, then convert
            your file with the <Link href="/">MP3 converter</Link>.
          </p>
        </div>
      </section>
      <section className="container-site py-12">
        <SectionHeading title="Frequently Asked Questions" />
        <div className="mx-auto max-w-3xl">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
      <RelatedLinks path={path} />
      <ToolsGrid exclude={path} />
    </>
  );
}
