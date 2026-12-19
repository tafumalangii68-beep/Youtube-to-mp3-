import type { Faq } from "./seo";
import { siteConfig } from "./site-config";

export const homeFaqs: Faq[] = [
  {
    q: "Is this YouTube to MP3 converter free to use?",
    a: "Yes. Every tool on this website is completely free — from the [MP4 to MP3 converter](/mp4-to-mp3) to the [audio compressor](/audio-compressor) and [audio merger](/audio-merger). There is no sign-up, no watermark and no limit on the number of files you convert.",
  },
  {
    q: "Can I convert any YouTube video to MP3?",
    a: "No. This site does not download from YouTube. YouTube's Terms of Service do not allow downloading videos unless YouTube provides a download option, and many videos are protected by copyright. If you own a video, download your original file from YouTube Studio (or use the file you uploaded) and convert it here. Our [step-by-step guide](/blog/convert-your-own-youtube-videos-to-mp3) shows how.",
  },
  {
    q: "What file formats are supported?",
    a: "You can convert MP4, WAV, M4A, AAC, MP3, FLAC, OGG, OPUS, WEBM and MOV files, as long as your browser can decode the audio track. The output can be MP3 (32–320 kbps), uncompressed WAV or [OGG Opus](/mp3-to-ogg). See [audio formats explained](/audio-formats-explained) for the differences.",
  },
  {
    q: "What is the best MP3 bitrate?",
    a: "320 kbps gives the best MP3 quality and is ideal for music. 192 kbps is a good balance of size and quality, while 96–128 kbps is fine for speech, podcasts and audiobooks. Read the full [MP3 bitrate guide](/mp3-bitrate-guide) or compare [128 vs 320 kbps](/blog/128-vs-320-kbps-mp3).",
  },
  {
    q: "Are my files private?",
    a: "Yes. Conversion runs entirely inside your web browser. Your files are never uploaded to a server, so nobody else can access them. Details are in our [privacy policy](/privacy-policy).",
  },
  {
    q: "What is the maximum file size?",
    a: `You can convert files up to ${siteConfig.maxFileSizeMB} MB. Very long files need a lot of memory, so on phones and older computers smaller files convert more reliably. Estimate sizes first with the [audio file size calculator](/audio-file-size-calculator).`,
  },
  {
    q: "How long does a conversion take?",
    a: "Most songs and short videos convert in a few seconds. Speed depends on your device and the file length — an hour-long recording may take a minute or more. The progress bar shows the real encoding progress.",
  },
  {
    q: "Will my MP3 have a watermark or audio ads?",
    a: "No. Your MP3 contains only your audio — no watermarks, no inserted ads and no added silence.",
  },
  {
    q: "What is YTMP3?",
    a: "YTMP3 is a free YT to MP3 converter that works in your browser. It converts video and audio files from your own device — such as videos you uploaded to YouTube — into MP3, [WAV](/youtube-to-wav) or [OGG](/mp3-to-ogg). It does not download videos from YouTube.",
  },
  {
    q: "Can I play the converted MP3 on an MP3 player or in my car?",
    a: "Yes. MP3 is the most compatible audio format, so your files play on MP3 players, car stereos (via USB), phones, smart speakers and computers. You can also preview each file in our built-in online player before downloading.",
  },
  {
    q: "Can I convert YouTube to MP3 in 320 kbps?",
    a: "Yes. Choose 320 kbps for the best MP3 quality, or a lower bitrate for smaller files. 320 kbps only sounds better if your source file is high quality — see the [MP3 bitrate guide](/mp3-bitrate-guide).",
  },
];

export const faqPageFaqs: { category: string; items: Faq[] }[] = [
  {
    category: "General",
    items: [
      homeFaqs[8],
      homeFaqs[0],
      homeFaqs[1],
      homeFaqs[7],
      homeFaqs[9],
      {
        q: "Do I need to install any software?",
        a: "No. The converter runs in any modern browser such as Chrome, Edge, Firefox or Safari. There is nothing to install and no account to create.",
      },
      {
        q: "Does the converter work on mobile devices?",
        a: "Yes. The site works on Android phones, iPhones, iPads, tablets, laptops and desktops. On mobile devices, very large files may convert more slowly because of limited memory.",
      },
    ],
  },
  {
    category: "Formats & quality",
    items: [
      homeFaqs[2],
      homeFaqs[3],
      homeFaqs[10],
      {
        q: "Will converting to MP3 improve the audio quality?",
        a: "No. Converting can keep quality but never add it. If your source is a low-quality file, choosing 320 kbps will only make the MP3 bigger, not better. Pick a bitrate equal to or lower than the source — see the [MP3 bitrate guide](/mp3-bitrate-guide).",
      },
      {
        q: "Why is my file not supported?",
        a: "The converter relies on your browser's built-in audio decoder. Some codecs (for example certain AC-3, DTS or protected DRM files) cannot be decoded by browsers. Try another browser, or try the general [audio converter](/audio-converter), which accepts the widest range of formats.",
      },
    ],
  },
  {
    category: "Privacy & limits",
    items: [
      homeFaqs[4],
      homeFaqs[5],
      {
        q: "Why is my conversion taking longer?",
        a: "Conversion speed depends on the length of your file and the speed of your device. A typical 4-minute song converts in a few seconds on a modern computer; hour-long recordings can take a minute or more.",
      },
      {
        q: "Can I convert copyrighted music?",
        a: "Only convert files you own or have permission to use. You are responsible for respecting copyright and the terms of the platforms you obtain media from. Read our [copyright policy](/copyright-policy).",
      },
    ],
  },
];
