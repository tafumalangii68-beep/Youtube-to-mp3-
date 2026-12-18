/**
 * Central site configuration.
 *
 * ✏️  EDIT THIS FILE before going live:
 *   - `url`: your real production domain (no trailing slash). Used for canonical
 *     URLs, the sitemap, robots.txt and Open Graph tags.
 *   - `owner`: your genuine owner / publisher details. Leave a field as an empty
 *     string if you don't want it shown — the UI hides empty values.
 */
export const siteConfig = {
  name: "YouTube to MP3",
  /** Replace with your real domain, e.g. "https://www.yourdomain.com" */
  url: "https://youtube-to-mp3-mu.vercel.app",
  locale: "en_US",
  description:
    "Free online YouTube to MP3 converter for your own audio and video files. Convert MP4, WAV, M4A and more to high-quality MP3 right in your browser — no uploads, no sign-up.",
  tagline: "A free and easy online tool to convert videos and audio files to high-quality MP3.",
  owner: {
    /** Your name or company name (shown in the header author box and About page). */
    name: "Felix Fischer",
    /** Short role shown under the name, e.g. "Founder & Developer". */
    role: "Digital Technology Writer",
    /** Author photo in /public (square image works best). Leave empty for initials. */
    image: "/images/felix-fischer.jpg",
    /** Author bio shown in the author box on the About and guide pages. */
    bio: "Felix Fischer is a digital technology writer specializing in online audio tools, MP3 conversion, and media utilities. He enjoys exploring simple solutions that make working with digital audio easier. Through practical tutorials and informative articles, Felix helps readers understand audio conversion tools and use online media resources more effectively.",
    /** Public contact email. Leave empty to hide the email link. */
    email: "worldwebsites906@gmail.com",
    /** Optional postal / business address. */
    address: "",
  },
  /**
   * Contact page details. Edit these to match what you can actually promise.
   * Leave `businessHours` empty to hide that card.
   */
  contact: {
    responseTime: "Within 24 hours",
    businessHours: "",
    responseTimes: [
      { label: "General inquiries", value: "Within 24 hours", fast: true },
      { label: "Technical issues", value: "Within 24 hours", fast: true },
      { label: "Partnership / press", value: "2–3 business days", fast: false },
    ],
  },
  /**
   * Social profile URLs shown as icons in the footer.
   * Paste your full profile link (e.g. "https://www.facebook.com/yourpage").
   * An empty value ("") still shows the icon, just without a link.
   */
  social: {
    facebook: "",
    x: "",
    instagram: "",
    youtube: "",
    pinterest: "",
    linkedin: "",
    tiktok: "",
  },
  /** Last date the legal pages were reviewed (YYYY-MM-DD). */
  legalUpdated: "2026-12-17",
  /** Max local file size accepted by the converters, in megabytes. */
  maxFileSizeMB: 500,
} as const;

export type NavLink = { href: string; label: string; description?: string };

export const toolLinks: NavLink[] = [
  { href: "/", label: "YouTube to MP3", description: "Convert your own video & audio files to MP3" },
  { href: "/youtube-to-wav", label: "YouTube to WAV", description: "Lossless WAV from your own videos" },
  { href: "/mp4-to-mp3", label: "MP4 to MP3", description: "Extract audio from MP4 videos" },
  { href: "/wav-to-mp3", label: "WAV to MP3", description: "Compress WAV files to MP3" },
  { href: "/m4a-to-mp3", label: "M4A to MP3", description: "Convert Apple audio to MP3" },
  { href: "/mp3-to-ogg", label: "MP3 to OGG", description: "Convert MP3 to OGG Opus" },
  { href: "/audio-converter", label: "Audio Converter", description: "Convert between MP3 and WAV" },
  { href: "/audio-compressor", label: "Audio Compressor", description: "Reduce audio file size" },
  { href: "/audio-merger", label: "Audio Merger", description: "Join several files into one" },
  { href: "/audio-file-size-calculator", label: "Audio File Size Calculator", description: "Estimate audio file sizes" },
];

export const guideLinks: NavLink[] = [
  { href: "/mp3-bitrate-guide", label: "MP3 Bitrate Guide", description: "Pick the right MP3 quality" },
  { href: "/audio-formats-explained", label: "Audio Formats Explained", description: "MP3, WAV, M4A, FLAC & more" },
];

export const companyLinks: NavLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
  { href: "/faq", label: "FAQ" },
];

export const legalLinks: NavLink[] = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/copyright-policy", label: "Copyright Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
