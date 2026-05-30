import Link from "next/link";
import { Fragment } from "react";
import { CalendarDays, Clock, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { Card } from "@/components/ui/Card";
import { AdSlot } from "@/components/ui/AdSlot";
import { DisclaimerNotice } from "@/components/sections/DisclaimerNotice";
import { FaqSection } from "@/components/sections/FaqSection";
import { RelatedTools } from "@/components/sections/RelatedTools";
import {
  relatedArticlesFor,
  type Article,
  type ArticleBlock,
  type Segment,
} from "@/lib/blog";
import { getTool, type Tool } from "@/lib/tools";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Deterministic date format to avoid hydration mismatches. */
function formatDate(iso: string) {
  const d = new Date(iso);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

function Segments({ content }: { content: Segment[] }) {
  return (
    <>
      {content.map((seg, i) =>
        typeof seg === "string" ? (
          <Fragment key={i}>{seg}</Fragment>
        ) : (
          <Link key={i} href={seg.href}>
            {seg.text}
          </Link>
        ),
      )}
    </>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "p":
    default:
      return (
        <p>
          <Segments content={block.content} />
        </p>
      );
  }
}

export function ArticlePage({ article }: { article: Article }) {
  const relatedTools = article.relatedTools
    .map((slug) => getTool(slug))
    .filter((t): t is Tool => Boolean(t));
  const relatedArticles = relatedArticlesFor(article);

  const mid = Math.ceil(article.body.length / 2);
  const firstHalf = article.body.slice(0, mid);
  const secondHalf = article.body.slice(mid);

  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow={article.category}
        title={article.h1}
        crumbs={[
          { name: "Blog", href: "/blog" },
          { name: article.title, href: `/blog/${article.slug}` },
        ]}
        description={
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-dim">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" aria-hidden />
              {formatDate(article.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden />
              {article.readTime}
            </span>
          </div>
        }
      />

      <Section className="py-10">
        <article className="mx-auto">
          {/* Intro */}
          <Prose className="mx-auto">
            {article.intro.map((para, i) => (
              <p key={i} className={i === 0 ? "!mt-0 text-lg text-fg/90" : "text-lg text-fg/90"}>
                <Segments content={para} />
              </p>
            ))}
          </Prose>

          {/* Ad: after the article introduction */}
          <div className="mx-auto mt-8 max-w-3xl">
            <AdSlot format="banner" slotId={`article-${article.slug}-top`} />
          </div>

          {/* Body with a mid-article ad */}
          <Prose className="mx-auto mt-8">
            {firstHalf.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            <div className="my-10">
              <AdSlot format="in-content" slotId={`article-${article.slug}-mid`} />
            </div>

            {secondHalf.map((block, i) => (
              <Block key={`s-${i}`} block={block} />
            ))}
          </Prose>

          <div className="mx-auto mt-10 max-w-3xl">
            <DisclaimerNotice />
          </div>
        </article>
      </Section>

      {/* Short FAQ */}
      <FaqSection
        items={article.faqs}
        title="Quick questions"
        description="A few common questions related to this guide."
      />

      {/* Related tools */}
      {relatedTools.length > 0 ? (
        <RelatedTools items={relatedTools} title="Tools mentioned in this guide" />
      ) : null}

      {/* Related articles + footer-area ad */}
      <Section className="py-12">
        {relatedArticles.length > 0 ? (
          <>
            <h2 className="text-xl font-semibold tracking-tight text-fg">
              Keep reading
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {relatedArticles.map((a) => (
                <Card key={a.slug} interactive className="group">
                  <span className="text-xs font-medium text-cyan-bright">
                    {a.category} · {a.readTime}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-fg">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {a.excerpt}
                  </p>
                  <Link
                    href={`/blog/${a.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan-bright transition-colors hover:text-cyan"
                  >
                    Read article
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Card>
              ))}
            </div>
          </>
        ) : null}

        <div className="mt-10">
          <AdSlot format="footer" slotId={`article-${article.slug}-bottom`} />
        </div>
      </Section>
    </main>
  );
}
