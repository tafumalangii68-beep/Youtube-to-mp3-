import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Site images are pre-optimized WebP/JPG files in /public/images, so they are served as-is.
    // This avoids on-the-fly resizing (and Vercel image-optimization quotas).
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
};

export default nextConfig;
