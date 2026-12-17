import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import { PageHero } from "@/components/PageHero";
import { AuthorBox } from "@/components/AuthorBox";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading, ToolsGrid } from "@/components/sections";
import { articleSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { HeroImage } from "@/components/SiteImage";
import { Waveform } from "@/components/illustrations";

const path = "/mp3-bitrate-guide";
const description =
  "Learn what MP3 bitrate means, how it affects audio quality and file size, and which bitrate (96, 128, 192, 256 or 320 kbps) is best for music, podcasts and audiobooks.";

export const metadata = pageMetadata({ title: "MP3 Bitrate Guide – 128 vs 192 vs 320 kbps Explained", description, path });

const rows = [
  { kbps: 96, quality: "Basic", best: "Voice, podcasts, small files", mb: 0.72 },
  { kbps: 128, quality: "Good", best: "General listening, casual use", mb: 0.96 },
  { kbps: 192, quality: "Better", best: "Music with decent quality", mb: 1.44 },
  { kbps: 256, quality: "High", best: "High-quality music, most users", mb: 1.92 },
  { kbps: 320, quality: "Best", best: "Best sound quality, for music lovers", mb: 2.4 },
];

const faqs = [
  { q: "Is 320 kbps MP3 the same as CD quality?", a: "No. CD audio is 1,411 kbps uncompressed. A 320 kbps MP3 is lossy, but for most listeners on most equipment it is very hard to tell apart from the CD in blind tests." },
  { q: "Can I hear the difference between 192 and 320 kbps?", a: "On good headphones with complex music, some trained listeners can. On phone speakers, car stereos or Bluetooth earbuds the difference is usually inaudible." },
  { q: "Should I use CBR or VBR?", a: "Variable bitrate (VBR) can give slightly better quality per megabyte, while constant bitrate (CBR) gives predictable file sizes and maximum compatibility. Our converter uses CBR." },
  { q: "What bitrate is best for podcasts?", a: "96 kbps stereo or 64 kbps mono is common for spoken-word podcasts. Use 128 kbps if your show includes music." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={[articleSchema("MP3 Bitrate Guide", description, path), faqSchema(faqs)]} />
      <PageHero
        crumbs={[{ label: "MP3 Bitrate Guide", href: path }]}
        title="MP3 Bitrate Guide"
        intro={<p>Learn what MP3 bitrate means, how it affects audio quality and file size, and which bitrate is best for your needs.</p>}
        illustration={<HeroImage name="bitrate-guide" />}
      />
      <div className="container-site -mt-6 hidden sm:block" aria-hidden="true">
        <svg viewBox="0 0 800 50" className="h-12 w-full max-w-2xl">
          <Waveform x={0} y={25} width={800} height={46} bars={110} color="#E7A273" seed={0.9} />
        </svg>
      </div>

      <article className="container-site mt-8">
        <div className="card prose-site p-6 sm:p-8">
          <h2 className="!mt-0">What Is MP3 Bitrate?</h2>
          <p>
            Bitrate is the amount of audio data processed per second, measured in kilobits per second (kbps). A higher bitrate
            gives the encoder more data to describe the sound, which generally means better audio quality — and a larger file.
          </p>
          <p>
            Because MP3 is a <strong>lossy</strong> format, the encoder removes sounds that are masked or hard to hear. At low
            bitrates it has to remove more, which can cause “swishy” cymbals, muddy bass or a narrower stereo image.
          </p>

          <h2>Common MP3 Bitrates and Their Uses</h2>
          <div className="not-prose -mx-2 overflow-x-auto sm:mx-0">
            <table className="w-full min-w-[520px] overflow-hidden rounded-xl text-left text-sm">
              <thead className="bg-accent-soft text-fg">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Bitrate</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Audio Quality</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Best For</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Size / minute</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((r) => (
                  <tr key={r.kbps}>
                    <th scope="row" className="px-4 py-3 font-bold text-fg">{r.kbps} kbps</th>
                    <td className="px-4 py-3">{r.quality}</td>
                    <td className="px-4 py-3">{r.best}</td>
                    <td className="px-4 py-3 tabular-nums">≈ {r.mb.toFixed(2)} MB</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs">Sizes in decimal megabytes for stereo CBR audio.</p>

          <h2>Audio Quality Explained</h2>
          <h3>96 kbps — speech</h3>
          <p>Clear enough for voices, lectures and audiobooks. Music sounds noticeably thin, especially cymbals and reverb.</p>
          <h3>128 kbps — the classic standard</h3>
          <p>Long the default for downloads and streaming. Fine for casual listening, background music and phone speakers.</p>
          <h3>192 kbps — the sweet spot</h3>
          <p>Most listeners can’t distinguish it from higher bitrates on everyday equipment, at 40% less space than 320 kbps.</p>
          <h3>256 kbps — high quality</h3>
          <p>Comparable to what major music stores sell. A great choice for building a music library.</p>
          <h3>320 kbps — maximum MP3 quality</h3>
          <p>The highest bitrate the MP3 standard allows. Choose it for music you care about, or when the source is lossless.</p>

          <h2>How to choose</h2>
          <ul>
            <li><strong>Never exceed your source:</strong> converting a 128 kbps file to 320 kbps only makes it larger.</li>
            <li><strong>Consider storage:</strong> use the <Link href="/audio-file-size-calculator">audio file size calculator</Link> to compare sizes.</li>
            <li><strong>Need smaller files?</strong> Lower the bitrate or switch to mono with the <Link href="/audio-compressor">audio compressor</Link>, or try OGG Opus with <Link href="/mp3-to-ogg">MP3 to OGG</Link>.</li>
            <li><strong>Ready to convert?</strong> Use our <Link href="/">YouTube to MP3 converter</Link> for your own files, or the <Link href="/wav-to-mp3">WAV to MP3</Link> tool.</li>
          </ul>
        </div>
      </article>
      <div className="container-site mt-6">
        <AuthorBox />
      </div>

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
