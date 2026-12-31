import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the dev server be used from this Mac's Wi-Fi address (and a phone on it). Update if the address changes.
  allowedDevOrigins: ["192.168.0.22"],
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
