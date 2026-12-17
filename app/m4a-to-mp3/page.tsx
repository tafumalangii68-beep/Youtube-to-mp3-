import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { HeadphonesIllustration } from "@/components/illustrations";
import { pageMetadata } from "@/lib/seo";

const path = "/m4a-to-mp3";
const intro = "Convert M4A files from iPhone Voice Memos, iTunes or GarageBand into universally compatible MP3 audio — free and private.";

export const metadata = pageMetadata({
  title: "M4A to MP3 Converter – Convert Apple Audio to MP3",
  description: "Convert M4A and AAC files (iPhone Voice Memos, iTunes, GarageBand) to MP3 for free. Choose 96–320 kbps. Runs in your browser with no file uploads.",
  path,
});

export default function Page() {
  return (
    <ToolPage
      path={path}
      label="M4A to MP3"
      title="M4A to MP3 Converter"
      intro={intro}
      illustration={<HeadphonesIllustration className="w-full" />}
      converter={{
        extensions: ["m4a", "aac", "mp4"],
        dropTitle: "Drag & drop an M4A file here",
        chooseLabel: "Choose M4A File",
        formatsHint: "M4A, AAC (unprotected)",
        formats: ["mp3"],
      }}
      howTitle="How to Convert M4A to MP3"
      steps={[
        { title: "1. Select your M4A", text: "Choose a voice memo, song or recording." },
        { title: "2. Choose bitrate", text: "Match or slightly exceed the source bitrate." },
        { title: "3. Download MP3", text: "Play it back, then save it to your device." },
      ]}
      content={
        <>
          <h2>What is an M4A file?</h2>
          <p>
            M4A is an MPEG-4 audio file, usually containing AAC audio (sometimes Apple Lossless/ALAC). Apple uses it for Voice
            Memos, iTunes purchases and GarageBand exports. It sounds great, but some car stereos, older MP3 players and web
            forms only accept MP3.
          </p>
          <h2>Choosing the right bitrate</h2>
          <p>
            iPhone Voice Memos are typically 64 kbps (or lossless on newer settings), and iTunes Store songs are 256 kbps AAC.
            Converting to an MP3 at a similar or slightly higher bitrate keeps quality without wasting space — see the{" "}
            <Link href="/mp3-bitrate-guide">MP3 bitrate guide</Link>.
          </p>
          <h2>Protected files</h2>
          <p>
            Older iTunes purchases with “M4P” protection and Apple Music downloads are DRM-protected and cannot be converted.
            This tool does not bypass DRM.
          </p>
        </>
      }
      faqs={[
        { q: "Can I convert iPhone Voice Memos to MP3?", a: "Yes. Share the memo to the Files app or your computer, then open it here. Voice memos are standard M4A files." },
        { q: "Is M4A better quality than MP3?", a: "At the same bitrate, AAC (inside M4A) is generally a little more efficient than MP3. Converting to MP3 is about compatibility, not quality." },
        { q: "Can I convert Apple Music songs?", a: "No. Apple Music and M4P files are protected by DRM, and this site does not circumvent copy protection." },
        { q: "Does it work on iPhone?", a: "Yes. The converter works in Safari on iOS 15 and later. Very long files may be slower on older devices." },
      ]}
    />
  );
}
