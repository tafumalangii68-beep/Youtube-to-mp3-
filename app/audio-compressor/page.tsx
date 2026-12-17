import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { HeadphonesIllustration } from "@/components/illustrations";
import { pageMetadata } from "@/lib/seo";

const path = "/audio-compressor";
const intro = "Reduce audio file size online for free. Shrink MP3, WAV, M4A and other files with a lower bitrate or mono output — perfect for email, WhatsApp and uploads.";

export const metadata = pageMetadata({
  title: "Audio Compressor – Reduce MP3 & Audio File Size Online",
  description: "Free online audio compressor. Make MP3, WAV, M4A and FLAC files smaller by lowering the bitrate or converting to mono. Private, in-browser, no upload.",
  path,
});

export default function Page() {
  return (
    <ToolPage
      path={path}
      label="Audio Compressor"
      title="Audio Compressor"
      intro={intro}
      illustration={<HeadphonesIllustration className="w-full" />}
      converter={{
        dropTitle: "Drag & drop an audio file to compress",
        chooseLabel: "Choose Audio File",
        formatsHint: "MP3, WAV, M4A, AAC, FLAC, OGG, MP4 and more",
        formats: ["mp3", "ogg"],
        defaultBitrate: 96,
        showChannels: true,
        showSavings: true,
      }}
      howTitle="How to Compress an Audio File"
      steps={[
        { title: "1. Add your file", text: "Choose the audio or video file you want to make smaller." },
        { title: "2. Lower the bitrate", text: "Pick 64–128 kbps and Mono for the biggest savings." },
        { title: "3. Download", text: "See how much space you saved, preview and save the file." },
      ]}
      content={
        <>
          <h2>How audio compression makes files smaller</h2>
          <p>
            Audio file size depends mainly on <strong>bitrate × duration</strong>. Lowering the bitrate from 320 kbps to 96 kbps
            makes a file about <strong>70% smaller</strong>. Switching from stereo to mono can roughly halve the data needed
            again, with no audible loss for voice recordings.
          </p>
          <h2>Recommended settings</h2>
          <ul>
            <li><strong>Voice notes, lectures, podcasts:</strong> 64–96 kbps, Mono</li>
            <li><strong>Music for casual listening:</strong> 128 kbps, Stereo</li>
            <li><strong>Email or WhatsApp attachments:</strong> 64 kbps, Mono</li>
            <li><strong>Smallest possible file:</strong> OGG (Opus) at 32–64 kbps — Opus sounds better than MP3 at low bitrates</li>
          </ul>
          <h2>Will compression reduce quality?</h2>
          <p>
            Yes, a little — compressed formats remove detail to save space. For speech the difference is usually inaudible
            even at 64 kbps. For music, stay at 128 kbps or above. Check sizes before converting with the{" "}
            <Link href="/audio-file-size-calculator">audio file size calculator</Link>, and learn more in the{" "}
            <Link href="/mp3-bitrate-guide">MP3 bitrate guide</Link>.
          </p>
          <p className="text-sm">
            Note: this tool reduces <em>file size</em>. It does not apply dynamic-range compression (the audio effect that
            evens out loud and quiet parts).
          </p>
        </>
      }
      faqs={[
        { q: "How much smaller will my file get?", a: "It depends on the original. A 320 kbps MP3 compressed to 96 kbps mono is roughly 70–85% smaller. WAV files can shrink by over 90%. The tool shows the exact saving after compressing." },
        { q: "What is the best setting for voice recordings?", a: "64–96 kbps in Mono. Voices sound clear at these settings and files stay very small." },
        { q: "Should I choose MP3 or OGG?", a: "MP3 plays everywhere. OGG (Opus) gives better quality at very low bitrates but is not supported by some older devices and Apple apps." },
        { q: "Is my audio uploaded?", a: "No. Compression happens inside your browser, so your files stay on your device." },
      ]}
    />
  );
}
