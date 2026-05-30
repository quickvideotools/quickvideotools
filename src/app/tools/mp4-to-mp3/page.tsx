/**
 * Dedicated static route for the MP4-to-MP3 tool.
 *
 * This file takes precedence over /tools/[slug]/page.tsx in the App Router,
 * so the [slug] route's generateStaticParams correctly excludes "mp4-to-mp3".
 *
 * The converter is a heavy client component (FFmpeg WASM). We use a client-side
 * loader wrapper (Mp4ToMp3ConverterLoader) that calls next/dynamic with ssr:false —
 * next/dynamic with ssr:false is only allowed inside Client Components in Next.js 16+.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTool } from "@/lib/tools";
import { ToolPage } from "@/components/tools/ToolPage";
import { buildMetadata } from "@/lib/seo";
import { Mp4ToMp3ConverterLoader } from "@/components/tools/Mp4ToMp3ConverterLoader";

const tool = getTool("mp4-to-mp3");

export function generateMetadata(): Metadata {
  if (!tool) return {};
  return buildMetadata({
    title: tool.metaTitle,
    description: tool.metaDescription,
    path: "/tools/mp4-to-mp3",
  });
}

export default function Mp4ToMp3Page() {
  if (!tool) notFound();
  return <ToolPage tool={tool} converter={<Mp4ToMp3ConverterLoader />} />;
}
