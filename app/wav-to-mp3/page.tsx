import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { FormatsIllustration } from "@/components/illustrations";
import { pageMetadata } from "@/lib/seo";

const path = "/wav-to-mp3";
const intro = "Shrink large WAV recordings into compact, high-quality MP3 files — up to 90% smaller, converted privately in your browser.";

export const metadata = pageMetadata({
  title: "WAV to MP3 Converter – Compress WAV to MP3 Online",
  description: "Convert WAV to MP3 online for free. Reduce WAV file size by up to 90% with 128–320 kbps MP3 encoding. Private, in-browser conversion with no uploads.",
  path,
});

export default function Page() {
  return (
    <ToolPage
      path={path}
      label="WAV to MP3"
      title="WAV to MP3 Converter"
      intro={intro}
      illustration={<FormatsIllustration className="w-full" />}
      converter={{
        extensions: ["wav"],
        dropTitle: "Drag & drop a WAV file here",
        chooseLabel: "Choose WAV File",
        formatsHint: "WAV (PCM)",
        formats: ["mp3"],
      }}
      howTitle="How to Convert WAV to MP3"
      steps={[
        { title: "1. Add your WAV", text: "Drop a WAV recording or choose it from your device." },
        { title: "2. Set the quality", text: "Pick an MP3 bitrate between 32 and 320 kbps." },
        { title: "3. Save your MP3", text: "Listen to the result and download it." },
      ]}
      content={
        <>
          <h2>WAV vs MP3: what changes?</h2>
          <p>
            WAV stores uncompressed audio. A 4-minute stereo song at CD quality (44.1 kHz, 16-bit) is about <strong>40 MB</strong>.
            The same song as a 320 kbps MP3 is roughly <strong>9 MB</strong>, and at 128 kbps about 3.7 MB. MP3 removes sounds
            that are hard for people to hear, which is why it can be so much smaller.
          </p>
          <h2>When to keep WAV</h2>
          <p>
            Keep your original WAV if you still plan to edit, mix or master the audio — every MP3 encode discards a little
            information. Convert to MP3 for sharing, uploading, or listening on phones and players.
          </p>
          <p>
            Learn more about formats in <Link href="/audio-formats-explained">Audio Formats Explained</Link>, or convert other
            files with the general <Link href="/audio-converter">audio converter</Link>.
          </p>
        </>
      }
      faqs={[
        { q: "How much smaller is an MP3 than a WAV?", a: "A 320 kbps MP3 is about 4.4 times smaller than CD-quality WAV (1,411 kbps). A 128 kbps MP3 is about 11 times smaller." },
        { q: "What bitrate should I use for WAV to MP3?", a: "Use 320 kbps for music masters and 192–256 kbps for everyday listening. For voice recordings 96–128 kbps is usually plenty." },
        { q: "Are 24-bit and 32-bit float WAV files supported?", a: "Yes, as long as your browser can decode them. Modern Chrome, Edge, Firefox and Safari handle 16-bit, 24-bit and 32-bit float PCM WAV files." },
        { q: "Will my WAV metadata be kept?", a: "No. Tags such as artist and title are not copied into the MP3. You can add them afterwards with a tag editor." },
      ]}
    />
  );
}
