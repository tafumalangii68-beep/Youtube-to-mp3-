import { searchIndex, type SearchItem } from "./search-index";

/**
 * Hand-picked internal links for each page: closely related tools and reading.
 * Every href must exist in lib/search-index.ts (checked at build time below).
 */
export const related: Record<string, string[]> = {
  // Tools
  "/mp4-to-mp3": ["/blog/convert-your-own-youtube-videos-to-mp3", "/youtube-to-wav", "/audio-compressor", "/mp3-bitrate-guide"],
  "/wav-to-mp3": ["/blog/128-vs-320-kbps-mp3", "/audio-compressor", "/audio-formats-explained", "/audio-file-size-calculator"],
  "/m4a-to-mp3": ["/blog/convert-iphone-voice-memos-to-mp3", "/audio-merger", "/audio-formats-explained", "/mp3-bitrate-guide"],
  "/audio-converter": ["/audio-formats-explained", "/mp3-to-ogg", "/audio-merger", "/mp3-bitrate-guide"],
  "/audio-compressor": ["/blog/what-is-the-speed-of-voice", "/blog/128-vs-320-kbps-mp3", "/audio-file-size-calculator", "/mp3-to-ogg"],
  "/audio-merger": ["/blog/convert-your-own-youtube-videos-to-mp3", "/audio-compressor", "/m4a-to-mp3", "/audio-formats-explained"],
  "/youtube-to-wav": ["/blog/convert-your-own-youtube-videos-to-mp3", "/", "/audio-formats-explained", "/audio-file-size-calculator"],
  "/mp3-to-ogg": ["/audio-formats-explained", "/blog/128-vs-320-kbps-mp3", "/audio-compressor", "/audio-converter"],
  "/audio-file-size-calculator": ["/mp3-bitrate-guide", "/blog/what-is-the-speed-of-voice", "/audio-compressor", "/wav-to-mp3"],
  // Guides
  "/mp3-bitrate-guide": ["/blog/128-vs-320-kbps-mp3", "/audio-file-size-calculator", "/audio-compressor", "/wav-to-mp3"],
  "/audio-formats-explained": ["/mp3-to-ogg", "/m4a-to-mp3", "/wav-to-mp3", "/youtube-to-wav"],
  // Blog posts
  "/blog/convert-your-own-youtube-videos-to-mp3": ["/", "/mp4-to-mp3", "/youtube-to-wav", "/audio-merger"],
  "/blog/128-vs-320-kbps-mp3": ["/mp3-bitrate-guide", "/wav-to-mp3", "/audio-file-size-calculator", "/audio-compressor"],
  "/blog/convert-iphone-voice-memos-to-mp3": ["/m4a-to-mp3", "/audio-compressor", "/audio-merger", "/audio-formats-explained"],
  "/blog/what-is-the-speed-of-voice": ["/audio-file-size-calculator", "/audio-compressor", "/mp3-bitrate-guide", "/blog/convert-iphone-voice-memos-to-mp3"],
  // Other pages
  "/faq": ["/", "/mp4-to-mp3", "/audio-compressor", "/mp3-bitrate-guide"],
  "/blog": ["/", "/audio-compressor", "/audio-merger", "/mp3-to-ogg"],
  "/about": ["/", "/audio-converter", "/blog", "/contact"],
  "/contact": ["/faq", "/", "/audio-converter", "/blog"],
  "/privacy-policy": ["/", "/audio-converter", "/faq", "/contact"],
  "/terms-and-conditions": ["/copyright-policy", "/privacy-policy", "/faq", "/"],
  "/copyright-policy": ["/blog/convert-your-own-youtube-videos-to-mp3", "/youtube-to-wav", "/terms-and-conditions", "/contact"],
  "/disclaimer": ["/about", "/privacy-policy", "/terms-and-conditions", "/"],
};

const byHref = new Map(searchIndex.filter((i) => i.type !== "FAQ").map((i) => [i.href, i]));

export function relatedFor(path: string): SearchItem[] {
  return (related[path] ?? []).map((href) => {
    const item = byHref.get(href);
    if (!item) throw new Error(`Related link "${href}" for "${path}" is not in the search index.`);
    return item;
  });
}
