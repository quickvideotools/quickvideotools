import type { NextConfig } from "next";

/**
 * COEP / COOP headers — required for SharedArrayBuffer, which @ffmpeg/ffmpeg
 * v0.12 uses internally for its Web Worker message-passing protocol.
 *
 * Scoped to /tools/mp4-to-mp3 only so that all other pages are unaffected.
 * Same-origin Next.js static assets (/_next/) pass COEP automatically.
 * next/font self-hosts Google Fonts, so no external font CDN is needed.
 * The FFmpeg WASM core files are fetched via CORS from a CDN (unpkg.com)
 * and converted to blob: URLs before being passed to the Worker, which keeps
 * them same-origin from the browser's perspective.
 *
 * These headers will be respected by Vercel on deployment without any extra
 * vercel.json configuration.
 */
const COEP_HEADERS = [
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Homepage — converter is embedded in the hero panel, so it also
        // needs cross-origin isolation (SharedArrayBuffer requirement).
        source: "/",
        headers: COEP_HEADERS,
      },
      {
        // Dedicated tool page
        source: "/tools/mp4-to-mp3",
        headers: COEP_HEADERS,
      },
    ];
  },
};

export default nextConfig;
