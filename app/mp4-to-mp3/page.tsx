import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { ClapperIllustration } from "@/components/illustrations";
import { pageMetadata } from "@/lib/seo";

const path = "/mp4-to-mp3";
const intro = "Convert MP4 videos to high-quality MP3 audio online. Fast, free, and easy — and your video never leaves your device.";

export const metadata = pageMetadata({
  title: "MP4 to MP3 Converter – Extract Audio from Video Free",
  description: "Extract audio from MP4 videos and save it as MP3 (up to 320 kbps). Free, private MP4 to MP3 converter that runs in your browser — no upload needed.",
  path,
});

export default function Page() {
  return (
    <ToolPage
      path={path}
      label="MP4 to MP3"
      title="MP4 to MP3 Converter"
      intro={intro}
      illustration={<ClapperIllustration className="w-full" />}
      converter={{
        extensions: ["mp4", "m4v", "mov", "webm", "3gp"],
        dropTitle: "Drag & drop an MP4 file here",
        chooseLabel: "Choose MP4 File",
        formatsHint: "MP4, M4V, MOV, WEBM, 3GP",
      }}
      howTitle="How to Convert MP4 to MP3"
      steps={[
        { title: "1. Choose your MP4", text: "Drop a video file or pick one from your device." },
        { title: "2. Pick a bitrate", text: "320 kbps for music, 128 kbps for speech." },
        { title: "3. Download the MP3", text: "Preview the audio and save it instantly." },
      ]}
      content={
        <>
          <h2>Why extract audio from an MP4?</h2>
          <p>
            MP4 is a container that usually holds an H.264 video stream and an AAC audio stream. If you only need the sound — a
            lecture, a podcast recording, a voice memo filmed on your phone, or music from your own video project — an MP3 is
            far smaller and plays on practically every device.
          </p>
          <h2>Which quality should I choose?</h2>
          <p>
            Most phone and camera videos store audio at 128–256 kbps AAC. Converting to <strong>192 kbps or 256 kbps MP3</strong>{" "}
            keeps nearly all of that quality. Choose 320 kbps for music where quality matters most, and 96–128 kbps for spoken
            content. Our <Link href="/mp3-bitrate-guide">MP3 bitrate guide</Link> explains the differences, and the{" "}
            <Link href="/audio-file-size-calculator">file size calculator</Link> shows how big the result will be.
          </p>
          <h2>Tips for best results</h2>
          <ul>
            <li>Very long videos need more memory — on phones, files under 200 MB convert most reliably.</li>
            <li>If the video has no audio track, the conversion will report an error.</li>
            <li>Only convert videos you created or have permission to use.</li>
          </ul>
        </>
      }
      faqs={[
        { q: "Does converting MP4 to MP3 reduce quality?", a: "MP3 is a lossy format, so a small amount of detail is discarded. At 192 kbps and above the difference from the original video's audio is very hard to hear." },
        { q: "Is my video uploaded anywhere?", a: "No. The audio is decoded and encoded locally in your browser. Your video never leaves your device." },
        { q: "Can I convert MOV or WEBM videos too?", a: "Yes. This page accepts MP4, M4V, MOV, WEBM and 3GP, provided your browser can decode the audio codec inside the file." },
        { q: "Why does my MP4 fail to convert?", a: "Some videos use audio codecs that browsers cannot decode (such as AC-3 or DTS) or are DRM-protected. Try a different browser or export the audio with your video editor." },
      ]}
    />
  );
}
