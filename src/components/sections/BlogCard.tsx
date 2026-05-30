import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { Article } from "@/lib/blog";

type BlogCardPost = Pick<
  Article,
  "slug" | "title" | "excerpt" | "category" | "readTime"
>;

export function BlogCard({ post }: { post: BlogCardPost }) {
  return (
    <Card interactive className="group flex h-full flex-col">
      {/* Visual placeholder for a future cover image */}
      <div
        aria-hidden
        className="mb-5 h-36 w-full rounded-xl bg-gradient-to-br from-surface-2 via-base-2 to-surface-2 ring-1 ring-inset ring-border-soft"
      />
      <div className="flex items-center gap-2 text-xs text-muted-dim">
        <span className="rounded-full border border-border bg-base-2/60 px-2.5 py-0.5 font-medium text-cyan-bright">
          {post.category}
        </span>
        <span>{post.readTime}</span>
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-fg">
        {post.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {post.excerpt}
      </p>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan-bright transition-colors hover:text-cyan"
      >
        Read article
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </Card>
  );
}
