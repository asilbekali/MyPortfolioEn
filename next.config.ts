import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP is quicker to prepare than AVIF, so photos show up sooner on the first visit.
  images: { formats: ["image/webp"] },

  // English has no prefix: /blog shows app/[lang]/blog with lang = en.
  rewrites: async () => [
    { source: "/", destination: "/en" },
    { source: "/:path((?!(?:en|uz|ru)(?:/|$)|api/|_next/|admin(?:/|$)).*)", destination: "/en/:path" },
  ],
  redirects: async () => [
    { source: "/en", destination: "/", permanent: false },
    { source: "/en/:path*", destination: "/:path*", permanent: false },
  ],
};

export default nextConfig;
