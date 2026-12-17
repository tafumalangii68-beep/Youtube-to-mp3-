import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { FormatsIllustration } from "@/components/illustrations";
import { AudioMerger } from "@/components/tools/AudioMerger";
import { pageMetadata } from "@/lib/seo";

const path = "/audio-merger";
const intro = "Join multiple audio files into one MP3, WAV or OGG. Reorder tracks, add gaps between them and download the merged file — free and private.";

export const metadata = pageMetadata({
  title: "Audio Merger – Combine & Join Audio Files Online",
  description: "Merge MP3, WAV, M4A and other audio files into one track online. Reorder files, add silence between them and export MP3, WAV or OGG. Free, no upload.",
  path,
});

export default function Page() {
  return (
    <ToolPage
      path={path}
      label="Audio Merger"
      title="Audio Merger"
      intro={intro}
      illustration={<FormatsIllustration className="w-full" />}
      tool={<AudioMerger />}
      howTitle="How to Merge Audio Files"
      steps={[
        { title: "1. Add your files", text: "Select two or more audio or video files." },
        { title: "2. Set the order", text: "Use the arrows to reorder and choose a gap if you like." },
        { title: "3. Merge & download", text: "Combine them into one file and save it." },
      ]}
      content={
        <>
          <h2>What you can do with the audio merger</h2>
          <ul>
            <li>Combine podcast intro, episode and outro into one file</li>
            <li>Join recordings that were split into several parts</li>
            <li>Create a continuous mix or playlist from your own songs</li>
            <li>Merge voice notes into a single message</li>
          </ul>
          <h2>Mixing different formats</h2>
          <p>
            You can merge files in different formats — for example an MP3 intro with a WAV recording and an M4A voice memo. All
            files are decoded at 44.1 kHz and combined in stereo; mono files are placed in both channels.
          </p>
          <h2>Tips</h2>
          <ul>
            <li>Choose a <strong>1–2 second gap</strong> to separate songs, or <strong>no gap</strong> for seamless joins.</li>
            <li>Use WAV output if you plan to edit the merged audio further.</li>
            <li>Need a smaller file afterwards? Run it through the <Link href="/audio-compressor">audio compressor</Link>.</li>
          </ul>
        </>
      }
      faqs={[
        { q: "How many files can I merge?", a: "Up to 20 files at a time, each up to 500 MB. Very long merges need more memory, so phones work best with shorter files." },
        { q: "Can I merge files with different formats?", a: "Yes. MP3, WAV, M4A, AAC, FLAC, OGG and even video files like MP4 can be mixed in one merge." },
        { q: "Can I change the order of the files?", a: "Yes. Use the up and down arrows next to each file. The merged audio follows the order shown in the list." },
        { q: "Are my files uploaded?", a: "No. Merging happens entirely inside your browser, so your audio never leaves your device." },
      ]}
    />
  );
}
