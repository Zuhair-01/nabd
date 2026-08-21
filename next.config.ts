import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps Turbopack from walking up into C:\Users\Zoher and picking a stray lockfile.
  turbopack: { root: __dirname },
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
  async redirects() {
    // /app/live was unified into /app/pulse (Phase 2c) — old bookmarks still work.
    return [{ source: "/app/live", destination: "/app/pulse", permanent: true }];
  },
};

export default nextConfig;
