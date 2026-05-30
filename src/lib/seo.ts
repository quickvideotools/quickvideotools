import type { Metadata } from "next";
import { site } from "@/lib/site";

type BuildMetadataArgs = {
  title: string;
  description: string;
  /** Absolute path beginning with "/". Used for the canonical URL. */
  path: string;
  /** Optional article publish date (ISO) for OpenGraph type=article. */
  publishedTime?: string;
};

/**
 * Builds per-page metadata with a canonical URL and OpenGraph/Twitter cards.
 * `metadataBase` is set on the root layout, so the canonical resolves against
 * https://quickvideotools.in.
 */
export function buildMetadata({
  title,
  description,
  path,
  publishedTime,
}: BuildMetadataArgs): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: publishedTime ? "article" : "website",
      url,
      siteName: site.name,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
