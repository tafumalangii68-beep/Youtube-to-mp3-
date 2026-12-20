/**
 * Blog posts. To add a post, append an object to `posts`.
 * Inline formatting in text: **bold** and [link text](/path).
 */
import type { ImageName } from "./images";

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; text: string };

export type Post = {
  slug: string;
  title: string;
  /** Shorter <title> for search results (max ~60 chars). Falls back to title. */
  seoTitle?: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  updated?: string;
  category: "How-To" | "Audio Quality" | "Guides" | "Audio Science";
  icon: "video" | "headphones" | "mic" | "waves";
  /** Cover image name from lib/images.ts (falls back to the icon cover). */
  image?: ImageName;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "what-is-the-speed-of-voice",
    title: "What Is the Speed of Voice? Speed of Sound & Speaking Rate Explained",
    seoTitle: "Speed of Voice: Speed of Sound & Speaking Rate",
    description:
      "How fast does your voice travel through air and water, and how fast do people talk? The speed of sound, speaking rates in wpm, and what it means for audio files.",
    date: "2026-12-18",
    category: "Audio Science",
    icon: "waves",
    image: "blog-speed-of-voice",
    body: [
      { type: "p", text: "“The speed of voice” can mean two different things: **how fast your voice travels** from your mouth to someone’s ear, or **how fast you speak**. Both matter if you record, edit or convert audio, so this guide covers each one." },
      { type: "h2", text: "How fast does your voice travel?" },
      { type: "p", text: "Your voice is a sound wave, so it travels at the **speed of sound**. In dry air at 20 °C (68 °F), that is about **343 metres per second** — roughly **1,235 km/h or 767 mph**. A loud shout and a quiet whisper travel at the same speed; so do low and high voices." },
      { type: "h3", text: "Speed of sound in different materials" },
      { type: "ul", items: [
        "**Air (0 °C):** about 331 m/s",
        "**Air (20 °C):** about 343 m/s",
        "**Water:** about 1,480 m/s — more than four times faster than in air",
        "**Steel:** about 5,900 m/s",
      ] },
      { type: "p", text: "Sound travels faster in warmer air — roughly **0.6 m/s faster for every 1 °C**. It does not travel at all in a vacuum, which is why there is no sound in space." },
      { type: "tip", text: "Sound takes about **3 seconds to travel 1 km** in air. Count the seconds between a lightning flash and its thunder and divide by 3 to estimate the distance in kilometres (or by 5 for miles)." },
      { type: "h2", text: "How fast do people speak?" },
      { type: "p", text: "Speaking speed is measured in **words per minute (wpm)**. Typical ranges for English are:" },
      { type: "ul", items: [
        "**Slow, careful speech:** under 110 wpm",
        "**Presentations and lectures:** about 100–150 wpm",
        "**Everyday conversation:** about 120–150 wpm",
        "**Podcasts and audiobooks:** about 150–160 wpm",
        "**Fast talkers:** 160 wpm and above",
      ] },
      { type: "h3", text: "How high is the human voice?" },
      { type: "p", text: "The basic pitch (fundamental frequency) of an adult speaking voice is typically around **85–180 Hz for men** and **165–255 Hz for women**. Harmonics and consonants reach several thousand hertz, which is why speech still sounds clear at modest bitrates." },
      { type: "h2", text: "What this means for your audio files" },
      { type: "p", text: "If you know your script length, you can estimate both recording time and file size. Divide the word count by your speaking rate to get minutes, then use the [audio file size calculator](/audio-file-size-calculator)." },
      { type: "ul", items: [
        "**1,500-word script at 150 wpm** = about 10 minutes",
        "**10 minutes at 96 kbps MP3** = about 7.2 MB",
        "**10 minutes as CD-quality WAV** = about 106 MB",
      ] },
      { type: "p", text: "Because voices sit in a fairly narrow frequency range, **64–96 kbps** is usually plenty for speech. Shrink voice recordings with the [audio compressor](/audio-compressor), and see the [MP3 bitrate guide](/mp3-bitrate-guide) for music settings." },
      { type: "p", text: "Just as every voice has its own pitch, every body has its own natural shape. If you enjoy simple online tools like this one, you can find out your body type in seconds with the free [Body Type Calculator](https://bodytypecalculator.pro/)." },
    ],
  },
  {
    slug: "convert-your-own-youtube-videos-to-mp3",
    title: "How to Convert Your Own YouTube Videos to MP3 (Step-by-Step)",
    seoTitle: "How to Convert Your Own YouTube Videos to MP3",
    description:
      "A simple, legal way for creators to turn their uploaded YouTube videos into MP3 audio using YouTube Studio and a free browser-based converter.",
    date: "2026-12-18",
    category: "How-To",
    icon: "video",
    image: "blog-own-videos",
    body: [
      { type: "p", text: "If you run a YouTube channel, your videos are a goldmine of audio content. Interviews can become podcast episodes, tutorials can become audio lessons, and music performances can become tracks for your fans. The good news: getting MP3 audio from **your own** uploads is quick, free and fully within YouTube’s rules." },
      { type: "h2", text: "Why creators convert their videos to MP3" },
      { type: "ul", items: [
        "**Repurpose content** as podcast episodes on Spotify, Apple Podcasts and other platforms.",
        "**Save space** — an MP3 is usually 90–95% smaller than the original HD video.",
        "**Create audiograms** and short audio clips for social media.",
        "**Archive** your spoken content in a format that plays anywhere.",
      ] },
      { type: "h2", text: "Step 1: Download your video from YouTube Studio" },
      { type: "ol", items: [
        "Go to **studio.youtube.com** and sign in with the channel that uploaded the video.",
        "Open **Content** in the left menu.",
        "Hover over the video, click the **⋮ Options** menu and choose **Download**.",
        "Save the MP4 file to your computer or phone.",
      ] },
      { type: "tip", text: "YouTube Studio gives you the processed version of your upload. If you still have the original export from your video editor, use that instead — it usually has better audio." },
      { type: "h2", text: "Step 2: Convert the MP4 to MP3" },
      { type: "ol", items: [
        "Open our [MP4 to MP3 converter](/mp4-to-mp3).",
        "Drag and drop your MP4, or click **Choose MP4 File**.",
        "Pick a bitrate: **320 kbps** for music, **128–192 kbps** for talk shows and tutorials.",
        "Click **Convert to MP3**, preview the result, then hit **Download MP3**.",
      ] },
      { type: "p", text: "The whole conversion happens inside your browser, so your video is never uploaded anywhere. Even long videos usually finish in under a minute on a modern computer." },
      { type: "h2", text: "What about videos you don’t own?" },
      { type: "p", text: "YouTube’s Terms of Service don’t allow downloading videos unless YouTube shows a download button or link — and most music and shows are protected by copyright. If you want offline listening of other people’s content, use YouTube Premium’s official offline feature, or ask the creator for the audio file. Our [copyright policy](/copyright-policy) explains more." },
      { type: "h2", text: "Quick checklist" },
      { type: "ul", items: [
        "Only convert videos you created or have permission to use.",
        "Choose the bitrate based on content type — see the [MP3 bitrate guide](/mp3-bitrate-guide).",
        "Keep your original video file as a master copy.",
        "Name your MP3 clearly, e.g. `episode-12-interview.mp3`.",
        "Need lossless audio for editing? Use [YouTube to WAV](/youtube-to-wav) instead.",
        "Add an intro or outro with the [audio merger](/audio-merger), and shrink long episodes with the [audio compressor](/audio-compressor).",
      ] },
    ],
  },
  {
    slug: "128-vs-320-kbps-mp3",
    title: "128 vs 320 kbps MP3: Can You Really Hear the Difference?",
    seoTitle: "128 vs 320 kbps MP3: Can You Hear the Difference?",
    description:
      "What MP3 bitrate actually changes, when 128 kbps is enough, when 320 kbps is worth it, and how to pick the right setting for music and speech.",
    date: "2026-12-18",
    category: "Audio Quality",
    icon: "headphones",
    image: "blog-bitrate",
    body: [
      { type: "p", text: "Few audio questions start more arguments than “128 or 320?”. The honest answer is: **it depends on what you’re listening to and what you’re listening with.** Here’s what actually changes between bitrates, and how to choose without overthinking it." },
      { type: "h2", text: "What bitrate means" },
      { type: "p", text: "Bitrate is how much data is used to store each second of audio, measured in kilobits per second (kbps). A 320 kbps MP3 uses 2.5× more data than a 128 kbps one. More data lets the encoder keep more detail — especially in complex sounds like cymbals, reverb and dense mixes." },
      { type: "h2", text: "File size at a glance" },
      { type: "ul", items: [
        "**128 kbps** — about 0.96 MB per minute (a 4-minute song ≈ 3.8 MB)",
        "**192 kbps** — about 1.44 MB per minute (≈ 5.8 MB)",
        "**320 kbps** — about 2.4 MB per minute (≈ 9.6 MB)",
      ] },
      { type: "p", text: "You can calculate any duration with the [audio file size calculator](/audio-file-size-calculator)." },
      { type: "h2", text: "When can you hear the difference?" },
      { type: "h3", text: "Usually audible" },
      { type: "ul", items: [
        "Good wired headphones or studio monitors in a quiet room",
        "Busy music: rock, orchestral, electronic with lots of high-frequency detail",
        "Sources that were already lossless (WAV, FLAC, CD)",
      ] },
      { type: "h3", text: "Usually not audible" },
      { type: "ul", items: [
        "Phone speakers, laptop speakers and most car stereos",
        "Bluetooth earbuds (they re-compress the audio anyway)",
        "Speech: podcasts, lectures, audiobooks and voice notes",
      ] },
      { type: "tip", text: "Try it yourself: convert the same WAV at 128 and 320 kbps with our [WAV to MP3 converter](/wav-to-mp3) and switch between them on your usual headphones. Your ears are the best judge." },
      { type: "h2", text: "Our recommendations" },
      { type: "ul", items: [
        "**Music you love:** 320 kbps",
        "**Everyday music library:** 192–256 kbps",
        "**Podcasts and voice:** 96–128 kbps",
        "**Audiobooks / lectures to save space:** 64–96 kbps",
        "**Smallest files with good quality:** OGG Opus at 64–96 kbps with [MP3 to OGG](/mp3-to-ogg)",
      ] },
      { type: "p", text: "One rule matters more than any number: **never convert to a higher bitrate than your source.** Turning a 128 kbps file into 320 kbps only makes it bigger. For a deeper dive, read the full [MP3 bitrate guide](/mp3-bitrate-guide), or shrink files you already have with the [audio compressor](/audio-compressor)." },
    ],
  },
  {
    slug: "convert-iphone-voice-memos-to-mp3",
    title: "How to Convert iPhone Voice Memos to MP3",
    seoTitle: "How to Convert iPhone Voice Memos to MP3 (Free)",
    description:
      "Voice Memos are saved as M4A files. Here’s how to export them from your iPhone or Mac and convert them to MP3 for free, without installing an app.",
    date: "2026-12-18",
    category: "Guides",
    icon: "mic",
    image: "blog-voice-memos",
    body: [
      { type: "p", text: "The iPhone Voice Memos app is perfect for recording interviews, lectures, song ideas and meetings. But it saves recordings as **M4A** files, which some websites, Windows apps, car stereos and older devices don’t accept. Converting them to MP3 fixes that in seconds." },
      { type: "h2", text: "Step 1: Get the recording off your iPhone" },
      { type: "h3", text: "Option A: Save to Files (on iPhone)" },
      { type: "ol", items: [
        "Open **Voice Memos** and tap the recording.",
        "Tap the **⋯** (More) button, then **Share**.",
        "Choose **Save to Files** and pick a folder.",
      ] },
      { type: "h3", text: "Option B: Use a Mac" },
      { type: "p", text: "Voice Memos syncs through iCloud. On your Mac, open the Voice Memos app and drag the recording to your desktop — you’ll get an M4A file." },
      { type: "h3", text: "Option C: Send it to Windows" },
      { type: "p", text: "Share the memo by email, AirDrop to a Mac, or upload it to iCloud Drive / OneDrive, then download it on your PC." },
      { type: "h2", text: "Step 2: Convert M4A to MP3" },
      { type: "ol", items: [
        "Open the [M4A to MP3 converter](/m4a-to-mp3) — it works in Safari on iPhone too.",
        "Choose your voice memo file.",
        "Select **96 kbps** or **128 kbps** — plenty for speech and much smaller than music settings.",
        "Tap **Convert to MP3**, listen to the preview, then **Download MP3**.",
      ] },
      { type: "tip", text: "On iPhone, Safari saves downloads to the Files app → Downloads folder. From there you can share the MP3 to WhatsApp, email or any app." },
      { type: "h2", text: "Why choose a lower bitrate for voice?" },
      { type: "p", text: "Voices don’t contain the wide range of high frequencies that music does. A 96 kbps MP3 of a voice memo sounds virtually identical to 320 kbps but is less than a third of the size — great for email attachments and messaging apps. To shrink memos you have already converted, use the [audio compressor](/audio-compressor) with the **Mono** option." },
      { type: "h2", text: "Combine several memos into one file" },
      { type: "p", text: "Recorded a lecture or interview in several parts? Join them in the right order with the [audio merger](/audio-merger) — you can even add a short pause between each part." },
      { type: "h2", text: "Is it private?" },
      { type: "p", text: "Yes. The conversion runs entirely in your browser, so your recordings — which are often personal — are never uploaded to a server. Read our [privacy policy](/privacy-policy) for details." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function readingMinutes(post: Post) {
  const text = post.body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
