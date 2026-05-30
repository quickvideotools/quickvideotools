import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { BlogCard } from "@/components/sections/BlogCard";
import { AdSlot } from "@/components/ui/AdSlot";
import { featuredTools } from "@/lib/tools";
import { articles } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Video Tips & Guides for Creators",
  description:
    "Practical, jargon-free guides on converting, compressing, and trimming your own videos. Tips and how-tos from QuickVideoTools.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="Blog"
        title="Video tips & guides for creators"
        crumbs={[{ name: "Blog", href: "/blog" }]}
        description={
          <p>
            Clear, practical reads to help you get more out of the video files
            you own — no jargon, no fluff.
          </p>
        }
      />

      <Section className="py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {articles.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </Section>

      {/* Related tools quick links */}
      <Section className="pb-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-bright">
          Jump to a tool
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {featuredTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-4 py-2.5 text-sm font-medium text-muted transition-all hover:-translate-y-0.5 hover:border-cyan/40 hover:text-fg"
              >
                <span
                  className={cn(
                    "grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br text-white",
                    tool.accent,
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                {tool.name}
              </Link>
            );
          })}
        </div>
      </Section>

      <Section className="pb-16">
        <AdSlot format="footer" slotId="blog-index-bottom" />
      </Section>
    </main>
  );
}
