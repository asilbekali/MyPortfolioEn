import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP is quicker to prepare than AVIF, so photos show up sooner on the first visit.
  images: { formats: ["image/webp"] },
};

export default nextConfig;
