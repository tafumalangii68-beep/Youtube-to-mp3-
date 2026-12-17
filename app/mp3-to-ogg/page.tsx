import Link from "next/link";
import { ToolPage } from "@/components/ToolPage";
import { FormatsIllustration } from "@/components/illustrations";
import { pageMetadata } from "@/lib/seo";

const path = "/mp3-to-ogg";
const intro = "Convert MP3 to OGG (Opus) online. Get smaller files with excellent quality for web apps, voice apps and open-source software — free and private.";

export const metadata = pageMetadata({
  title: "MP3 to OGG Converter – Convert MP3 to OGG Opus Online",
  description: "Convert MP3 (and WAV, M4A, FLAC) to OGG Opus in your browser. Smaller files with great quality, ideal for the web. Free, no upload, no sign-up.",
  path,
});

export default function Page() {
  return (
    <ToolPage
      path={path}
      label="MP3 to OGG"
      title="MP3 to OGG Converter"
      intro={intro}
      illustration={<FormatsIllustration className="w-full" />}
      converter={{
        dropTitle: "Drag & drop an MP3 file here",
        chooseLabel: "Choose MP3 File",
        formatsHint: "MP3 (also WAV, M4A, AAC, FLAC and more)",
        formats: ["ogg"],
        defaultFormat: "ogg",
        defaultBitrate: 128,
      }}
      howTitle="How to Convert MP3 to OGG"
      steps={[
        { title: "1. Choose your MP3", text: "Drop in an MP3 or another audio file." },
        { title: "2. Pick a bitrate", text: "96–128 kbps is excellent quality for Opus." },
        { title: "3. Download the OGG", text: "Preview the result and save your .ogg file." },
      ]}
      content={
        <>
          <h2>What is OGG?</h2>
          <p>
            OGG is an open, royalty-free container format. Our converter creates OGG files using the modern{" "}
            <strong>Opus codec</strong>, which delivers better quality than MP3 at the same bitrate — especially at low
            bitrates. Opus in OGG is widely used by web browsers, web apps, voice and chat apps, and open-source software.
          </p>
          <h2>MP3 vs OGG (Opus)</h2>
          <ul>
            <li><strong>Quality:</strong> Opus at 96 kbps typically sounds as good as MP3 at 128–160 kbps.</li>
            <li><strong>Size:</strong> for similar quality, OGG files are usually smaller.</li>
            <li><strong>Compatibility:</strong> MP3 plays everywhere; OGG Opus plays in Chrome, Firefox, Edge, Android and VLC, but not in some older or Apple apps.</li>
          </ul>
          <h2>Using OGG in games?</h2>
          <p>
            Some game engines (for example Unity and Godot) import OGG <strong>Vorbis</strong> rather than Opus. If your engine
            rejects the file, export WAV with the <Link href="/audio-converter">audio converter</Link> and let the engine
            compress it on import.
          </p>
          <h2>Browser support</h2>
          <p>
            OGG encoding uses your browser’s built-in Opus encoder (WebCodecs), available in current Chrome, Edge and Firefox. If
            your browser doesn’t support it, you’ll see a message — use MP3 output with the{" "}
            <Link href="/audio-converter">audio converter</Link> instead.
          </p>
          <p className="text-sm">
            Tip: converting MP3 to OGG re-encodes lossy audio. For the best result, convert from a lossless source such as WAV or
            FLAC when you have one.
          </p>
        </>
      }
      faqs={[
        { q: "Is the OGG file Vorbis or Opus?", a: "Opus. It’s the modern successor to Vorbis, stored in a standard .ogg file, and offers better quality at the same bitrate." },
        { q: "What bitrate should I choose for OGG?", a: "96–128 kbps is excellent for music, 48–64 kbps is great for speech. Opus stays clear even at low bitrates." },
        { q: "Why do I see a browser-support error?", a: "OGG encoding relies on the WebCodecs API. Use the latest Chrome, Edge or Firefox on desktop or Android." },
        { q: "Will converting MP3 to OGG improve quality?", a: "No. Converting can’t restore detail removed by MP3 compression. It’s useful when you need the OGG format or a smaller file." },
      ]}
    />
  );
}
