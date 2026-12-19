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
  async redirects() {
    return [
      // Send the old Vercel address to the real domain so search engines see one site.
      // (ytmp3converter.com → www is handled in Vercel → Settings → Domains.)
      {
        source: "/:path*",
        has: [{ type: "host", value: "youtube-to-mp3-mu.vercel.app" }],
        destination: "https://www.ytmp3converter.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
