import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps Turbopack from walking up into C:\Users\Zoher and picking a stray lockfile.
  turbopack: { root: __dirname },
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
};

export default nextConfig;
