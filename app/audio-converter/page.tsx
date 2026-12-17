import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { FormatsIllustration } from "@/components/illustrations";
import { pageMetadata } from "@/lib/seo";

const path = "/audio-converter";
const intro = "A free online audio converter for MP3 and WAV. Open FLAC, OGG, OPUS, AAC, M4A, WEBM and more, then save as MP3 or uncompressed WAV.";

export const metadata = pageMetadata({
  title: "Free Audio Converter Online – Convert to MP3 or WAV",
  description: "Free online audio converter. Convert FLAC, OGG, OPUS, AAC, M4A, MP3, WEBM and video files to MP3 or WAV right in your browser — no uploads, no limits.",
  path,
});

export default function Page() {
  return (
    <ToolPage
      path={path}
      label="Audio Converter"
      title="Audio Converter"
      intro={intro}
      illustration={<FormatsIllustration className="w-full" />}
      converter={{
        dropTitle: "Drag & drop an audio or video file",
        formatsHint: "MP3, WAV, FLAC, OGG, OPUS, AAC, M4A, MP4, WEBM, MOV",
        defaultFormat: "mp3",
      }}
      howTitle="How to Convert Audio Files"
      steps={[
        { title: "1. Add any file", text: "Audio or video — if your browser can play it, we can convert it." },
        { title: "2. Pick MP3 or WAV", text: "MP3 for small files, WAV for editing." },
        { title: "3. Download", text: "Preview the result and save it." },
      ]}
      content={
        <>
          <h2>MP3 or WAV — which output should I pick?</h2>
          <p>
            Choose <strong>MP3</strong> when you want small files for listening, sharing or uploading. Choose{" "}
            <strong>WAV</strong> when you need to edit the audio in a DAW or video editor, or when a service requires
            uncompressed PCM. WAV files from this tool are 16-bit at 44.1 kHz (CD quality).
          </p>
          <h2>Re-encoding MP3 files</h2>
          <p>
            You can convert an MP3 to a lower bitrate to save space, for example from 320 kbps to 128 kbps for an audiobook.
            Converting a low-bitrate MP3 to a higher bitrate will not restore lost quality.
          </p>
          <p>
            Want to know the output size before converting? Try the <Link href="/audio-file-size-calculator">audio file size calculator</Link>.
          </p>
        </>
      }
      faqs={[
        { q: "Which input formats does the audio converter support?", a: "MP3, WAV, FLAC, OGG, OPUS, AAC, M4A, MP4, M4V, MOV, WEBM and 3GP — any file your browser's built-in decoder can read." },
        { q: "Can I convert FLAC to MP3?", a: "Yes. Choose your FLAC file and select MP3 output. FLAC decoding is supported in all modern browsers." },
        { q: "Is there a limit on the number of conversions?", a: "No. Convert as many files as you like. Each file can be up to 500 MB." },
        { q: "Why is my WAV output so large?", a: "WAV is uncompressed: about 10 MB per minute of stereo CD-quality audio. Choose MP3 if you need a smaller file." },
      ]}
    />
  );
}
