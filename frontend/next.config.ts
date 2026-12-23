import type { NextConfig } from "next";

const LIVE_API = "https://bharatsanskriti-api.onrender.com";

// VITE_API_BASE_URL is still read, so the variable already set on Vercel keeps working.
const apiBase =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.VITE_API_BASE_URL ||
  (process.env.VERCEL ? LIVE_API : "http://localhost:5000");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: { NEXT_PUBLIC_API_BASE_URL: apiBase.replace(/\/+$/, "") },
  images: {
    // Few widths and a month-long cache: 620 photos stay well inside Vercel's free image quota.
    deviceSizes: [640, 1080, 1600],
    imageSizes: [128, 320, 480],
    qualities: [72],
    minimumCacheTTL: 60 * 60 * 24 * 31,
    localPatterns: [{ pathname: "/**", search: "" }],
  },
  // The free API can take a minute to wake; give the build time to hear from it.
  staticPageGenerationTimeout: 180,
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
