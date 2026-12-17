import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { HeroIllustration } from "@/components/illustrations";
import { pageMetadata } from "@/lib/seo";

const path = "/youtube-to-wav";
const intro = "Convert your own YouTube videos to lossless WAV audio. Download the original from YouTube Studio, drop it here and get uncompressed WAV for editing.";

export const metadata = pageMetadata({
  title: "YouTube to WAV Converter – Lossless Audio from Your Videos",
  description: "Turn your own YouTube videos into uncompressed WAV audio for editing in a DAW or video editor. Free, private, in-browser — no upload, no software.",
  path,
});

export default function Page() {
  return (
    <ToolPage
      path={path}
      label="YouTube to WAV"
      title="YouTube to WAV Converter"
      intro={intro}
      illustration={<HeroIllustration className="w-full" />}
      converter={{
        dropTitle: "Drag & drop your video file here",
        chooseLabel: "Choose Video File",
        formatsHint: "MP4, MOV, WEBM, M4A and more",
        formats: ["wav", "mp3"],
        defaultFormat: "wav",
      }}
      howTitle="How to Convert YouTube to WAV"
      steps={[
        { title: "1. Download from Studio", text: "In YouTube Studio → Content → ⋮ → Download, save your MP4." },
        { title: "2. Add it here", text: "Drop the MP4 into the converter and keep WAV selected." },
        { title: "3. Save the WAV", text: "Preview the audio and download the uncompressed WAV." },
      ]}
      content={
        <>
          <h2>Why choose WAV instead of MP3?</h2>
          <p>
            WAV is uncompressed, so converting to WAV adds <strong>no extra quality loss</strong> on top of the audio in your
            video. That makes it the best choice when you plan to <strong>edit, mix, master or re-encode</strong> the audio in
            software such as Audacity, Adobe Audition, Premiere Pro or DaVinci Resolve.
          </p>
          <p>
            The trade-off is size: CD-quality stereo WAV uses about 10 MB per minute. For listening or sharing, the{" "}
            <Link href="/">YouTube to MP3 converter</Link> is a better fit.
          </p>
          <h2>Only for videos you own</h2>
          <p>
            This tool does not download from YouTube. Use it with videos you created and uploaded, or files you have permission
            to use. Read our <Link href="/copyright-policy">copyright policy</Link> for details.
          </p>
          <h2>Output details</h2>
          <ul>
            <li>Format: WAV (PCM), 16-bit</li>
            <li>Sample rate: 44.1 kHz</li>
            <li>Channels: same as the video (usually stereo)</li>
          </ul>
        </>
      }
      faqs={[
        { q: "Can I paste a YouTube link to get a WAV?", a: "No. Downloading from YouTube is not allowed by its Terms of Service unless YouTube provides a download option. If it’s your video, download it from YouTube Studio and convert the file here." },
        { q: "Is WAV better quality than MP3?", a: "WAV keeps the audio exactly as decoded from your video, while MP3 removes some detail to save space. For editing WAV is better; for listening, a 320 kbps MP3 is usually indistinguishable." },
        { q: "How big will the WAV file be?", a: "About 10 MB per minute for stereo 16-bit 44.1 kHz audio. A 10-minute video gives roughly a 100 MB WAV." },
        { q: "Does it work on mobile?", a: "Yes, in modern mobile browsers. Large WAV files need free storage space on your device." },
      ]}
    />
  );
}
