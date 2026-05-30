"use client";

/**
 * Thin client-side loader for Mp4ToMp3Converter.
 *
 * next/dynamic with ssr:false is only allowed inside Client Components (Next.js 16+).
 * This wrapper keeps the Server Component page clean while ensuring the heavy
 * FFmpeg WASM bundle is never evaluated during SSR/build.
 */

import dynamic from "next/dynamic";

export const Mp4ToMp3ConverterLoader = dynamic(
  () =>
    import("@/components/tools/Mp4ToMp3Converter").then(
      (m) => m.Mp4ToMp3Converter,
    ),
  { ssr: false },
);
