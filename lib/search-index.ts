import { faqPageFaqs } from "./faqs";
import { slugify } from "./slug";
import { posts } from "./blog";

export type SearchItem = {
  title: string;
  href: string;
  description: string;
  type: "Tool" | "Guide" | "Page" | "FAQ";
  /** Extra words people might type (synonyms, formats). */
  keywords?: string;
};

const pages: SearchItem[] = [
  { type: "Tool", title: "YouTube to MP3 Converter", href: "/", description: "Convert your own video and audio files to high-quality MP3 in your browser.", keywords: "home ytmp3 yt to mp3 yt mp3 converter free mp3 converter online youtube mp3 converter convert youtube to mp3 player 320 kbps video audio file" },
  { type: "Tool", title: "YouTube to WAV", href: "/youtube-to-wav", description: "Convert your own YouTube videos to lossless WAV audio.", keywords: "wav lossless youtube studio video uncompressed" },
  { type: "Tool", title: "MP3 to OGG", href: "/mp3-to-ogg", description: "Convert MP3 to OGG (Opus) for smaller files.", keywords: "ogg opus vorbis convert" },
  { type: "Tool", title: "Audio Compressor", href: "/audio-compressor", description: "Reduce audio file size with lower bitrate or mono.", keywords: "compress reduce size smaller shrink mono whatsapp email" },
  { type: "Tool", title: "Audio Merger", href: "/audio-merger", description: "Join multiple audio files into one.", keywords: "merge join combine concatenate joiner" },
  { type: "Tool", title: "MP4 to MP3", href: "/mp4-to-mp3", description: "Extract audio from MP4 videos and save as MP3.", keywords: "video mov webm m4v 3gp extract audio" },
  { type: "Tool", title: "WAV to MP3", href: "/wav-to-mp3", description: "Convert WAV audio files to high-quality MP3.", keywords: "compress wave pcm uncompressed" },
  { type: "Tool", title: "M4A to MP3", href: "/m4a-to-mp3", description: "Change M4A (Apple Audio) to MP3 easily.", keywords: "aac apple iphone voice memo itunes garageband" },
  { type: "Tool", title: "Audio Converter", href: "/audio-converter", description: "Convert FLAC, OGG, OPUS, AAC and more to MP3 or WAV.", keywords: "flac ogg opus aac wav mp3 convert format" },
  { type: "Tool", title: "Audio File Size Calculator", href: "/audio-file-size-calculator", description: "Estimate the file size of an audio file from duration and bitrate.", keywords: "calculator size mb storage duration bitrate estimate" },
  { type: "Guide", title: "MP3 Bitrate Guide", href: "/mp3-bitrate-guide", description: "128 vs 192 vs 320 kbps explained — choose the right MP3 quality.", keywords: "kbps quality 96 128 192 256 320 cbr vbr" },
  { type: "Guide", title: "Audio Formats Explained", href: "/audio-formats-explained", description: "MP3, WAV, M4A, AAC, FLAC, OGG and Opus compared.", keywords: "lossless lossy formats flac ogg opus aac wav" },
  { type: "Page", title: "Frequently Asked Questions", href: "/faq", description: "Answers about formats, quality, privacy and limits.", keywords: "faq help questions support" },
  { type: "Page", title: "About Us", href: "/about", description: "Our mission and the author behind the site.", keywords: "about author mission team felix" },
  { type: "Page", title: "Contact Us", href: "/contact", description: "Get in touch with questions, feedback or bug reports.", keywords: "contact email support feedback" },
  { type: "Page", title: "Privacy Policy", href: "/privacy-policy", description: "How we handle data — files never leave your device.", keywords: "privacy gdpr data cookies" },
  { type: "Page", title: "Terms & Conditions", href: "/terms-and-conditions", description: "Rules for using this website and its tools.", keywords: "terms conditions legal rules" },
  { type: "Page", title: "Copyright Policy", href: "/copyright-policy", description: "Our commitment to respecting copyright.", keywords: "copyright dmca legal" },
  { type: "Page", title: "Disclaimer", href: "/disclaimer", description: "Important information and non-affiliation notice.", keywords: "disclaimer legal affiliation" },
];

const faqs: SearchItem[] = faqPageFaqs.flatMap((c) =>
  c.items.map((f) => ({ type: "FAQ" as const, title: f.q, href: `/faq#${slugify(f.q)}`, description: f.a })),
);

const blog: SearchItem[] = [
  { type: "Page", title: "Blog", href: "/blog", description: "Tutorials and tips about MP3 conversion and audio quality.", keywords: "blog articles tutorials news posts" },
  ...posts.map((p) => ({ type: "Guide" as const, title: p.title, href: `/blog/${p.slug}`, description: p.description, keywords: `blog article ${p.category}` })),
];

export const searchIndex: SearchItem[] = [...pages, ...blog, ...faqs];

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

/** Returns items where every word of the query matches; title hits rank highest. */
export function searchSite(query: string, limit = 8): SearchItem[] {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of searchIndex) {
    const title = norm(item.title);
    const rest = norm(`${item.description} ${item.keywords ?? ""}`);
    let score = 0;
    let all = true;
    for (const t of terms) {
      if (title.includes(t)) score += title.startsWith(t) ? 8 : title.includes(` ${t}`) ? 6 : 4;
      else if (rest.includes(t)) score += 1;
      else {
        all = false;
        break;
      }
    }
    if (!all) continue;
    if (item.type !== "FAQ") score += 1;
    scored.push({ item, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.item);
}

export const popularSearches: SearchItem[] = pages.filter((p) =>
  ["/mp4-to-mp3", "/wav-to-mp3", "/m4a-to-mp3", "/audio-file-size-calculator", "/mp3-bitrate-guide"].includes(p.href),
);
