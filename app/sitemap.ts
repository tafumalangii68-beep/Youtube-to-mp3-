import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { posts } from "@/lib/blog";

const routes: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/mp4-to-mp3", priority: 0.9, freq: "monthly" },
  { path: "/wav-to-mp3", priority: 0.9, freq: "monthly" },
  { path: "/m4a-to-mp3", priority: 0.9, freq: "monthly" },
  { path: "/audio-converter", priority: 0.9, freq: "monthly" },
  { path: "/youtube-to-wav", priority: 0.9, freq: "monthly" },
  { path: "/mp3-to-ogg", priority: 0.8, freq: "monthly" },
  { path: "/audio-compressor", priority: 0.8, freq: "monthly" },
  { path: "/audio-merger", priority: 0.8, freq: "monthly" },
  { path: "/audio-file-size-calculator", priority: 0.8, freq: "monthly" },
  { path: "/mp3-bitrate-guide", priority: 0.8, freq: "monthly" },
  { path: "/audio-formats-explained", priority: 0.7, freq: "monthly" },
  { path: "/blog", priority: 0.7, freq: "weekly" },
  { path: "/faq", priority: 0.6, freq: "monthly" },
  { path: "/about", priority: 0.5, freq: "yearly" },
  { path: "/contact", priority: 0.4, freq: "yearly" },
  { path: "/privacy-policy", priority: 0.2, freq: "yearly" },
  { path: "/terms-and-conditions", priority: 0.2, freq: "yearly" },
  { path: "/copyright-policy", priority: 0.2, freq: "yearly" },
  { path: "/disclaimer", priority: 0.2, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteConfig.legalUpdated);
  return [
    ...routes.map((r) => ({ url: absoluteUrl(r.path), lastModified, changeFrequency: r.freq, priority: r.priority })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: new Date(p.updated ?? p.date), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
