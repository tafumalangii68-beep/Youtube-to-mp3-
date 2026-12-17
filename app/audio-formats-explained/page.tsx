import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import { PageHero } from "@/components/PageHero";
import { AuthorBox } from "@/components/AuthorBox";
import { JsonLd } from "@/components/JsonLd";
import { ToolsGrid } from "@/components/sections";
import { articleSchema, pageMetadata } from "@/lib/seo";
import { HeroImage } from "@/components/SiteImage";

const path = "/audio-formats-explained";
const description =
  "MP3, WAV, M4A, AAC, FLAC, OGG and Opus explained: lossy vs lossless, quality, file size and compatibility, so you can pick the right audio format.";

export const metadata = pageMetadata({ title: "Audio Formats Explained – MP3, WAV, M4A, FLAC & More", description, path });

const formats = [
  { name: "MP3", type: "Lossy", size: "Small", compat: "Universal", use: "Music libraries, sharing, any device" },
  { name: "AAC / M4A", type: "Lossy", size: "Small", compat: "Very high", use: "Apple devices, streaming, video soundtracks" },
  { name: "OGG Vorbis", type: "Lossy", size: "Small", compat: "Medium", use: "Games, open-source software" },
  { name: "Opus", type: "Lossy", size: "Very small", compat: "Medium", use: "Voice chat, streaming, WebRTC" },
  { name: "FLAC", type: "Lossless", size: "Large", compat: "Medium", use: "Archiving, hi-fi listening" },
  { name: "WAV", type: "Uncompressed", size: "Very large", compat: "High", use: "Recording, editing, mastering" },
];

export default function Page() {
  return (
    <>
      <JsonLd data={articleSchema("Audio Formats Explained", description, path)} />
      <PageHero
        crumbs={[{ label: "Audio Formats Explained", href: path }]}
        title="Audio Formats Explained"
        intro={<p>A plain-English guide to the most common audio formats — what they are, how they differ and when to use each one.</p>}
        illustration={<HeroImage name="formats" />}
      />
      <article className="container-site mt-8">
        <div className="card prose-site p-6 sm:p-8">
          <h2 className="!mt-0">Lossy, lossless and uncompressed</h2>
          <p>
            <strong>Uncompressed</strong> formats such as WAV store every sample exactly. <strong>Lossless</strong> formats such
            as FLAC compress the data like a ZIP file — smaller, but bit-for-bit identical when decoded. <strong>Lossy</strong>{" "}
            formats such as MP3, AAC and Opus discard sounds people are unlikely to hear, giving much smaller files.
          </p>
          <h2>Format comparison</h2>
          <div className="-mx-2 overflow-x-auto sm:mx-0">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-accent-soft text-fg">
                <tr>
                  {["Format", "Type", "File size", "Compatibility", "Best for"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {formats.map((f) => (
                  <tr key={f.name}>
                    <th scope="row" className="px-4 py-3 font-bold text-fg">{f.name}</th>
                    <td className="px-4 py-3">{f.type}</td>
                    <td className="px-4 py-3">{f.size}</td>
                    <td className="px-4 py-3">{f.compat}</td>
                    <td className="px-4 py-3">{f.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2>MP3</h2>
          <p>The most compatible audio format ever made. Plays on phones, cars, TVs, browsers and old MP3 players. Learn how to pick quality in the <Link href="/mp3-bitrate-guide">MP3 bitrate guide</Link>.</p>
          <h2>AAC and M4A</h2>
          <p>AAC is MP3’s successor and is slightly more efficient. M4A is the file container Apple uses for AAC audio. Need MP3 instead? Use <Link href="/m4a-to-mp3">M4A to MP3</Link>.</p>
          <h2>WAV</h2>
          <p>The standard for recording and editing. CD-quality stereo WAV uses about 10 MB per minute. Compress it with <Link href="/wav-to-mp3">WAV to MP3</Link>, or get WAV audio from your own videos with <Link href="/youtube-to-wav">YouTube to WAV</Link>.</p>
          <h2>FLAC</h2>
          <p>Lossless and roughly half the size of WAV — ideal for archiving CDs. Convert FLAC to MP3 with the <Link href="/audio-converter">audio converter</Link>.</p>
          <h2>OGG Vorbis and Opus</h2>
          <p>Open, royalty-free codecs. Opus is outstanding for speech at very low bitrates and is used by many voice-chat apps. Create OGG Opus files with the <Link href="/mp3-to-ogg">MP3 to OGG converter</Link>.</p>
          <h2>Video files (MP4, MOV, WEBM)</h2>
          <p>Video containers usually carry an AAC or Opus audio track. You can pull that audio out with <Link href="/mp4-to-mp3">MP4 to MP3</Link>.</p>
        </div>
      </article>
      <div className="container-site mt-6">
        <AuthorBox />
      </div>
      <RelatedLinks path={path} />
      <ToolsGrid />
    </>
  );
}
