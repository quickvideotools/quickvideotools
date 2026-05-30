import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqSection } from "@/components/sections/FaqSection";
import { Section } from "@/components/ui/Section";
import { AdSlot } from "@/components/ui/AdSlot";
import { faqs, extraFaqs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

const allFaqs = [...faqs, ...extraFaqs];

export const metadata: Metadata = buildMetadata({
  title: "FAQ — QuickVideoTools Questions & Answers",
  description:
    "Answers to common questions about QuickVideoTools: what it is, what it supports, responsible use, and what's coming next.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        crumbs={[{ name: "FAQ", href: "/faq" }]}
        description={
          <p>
            Honest answers about what QuickVideoTools is, how it works, and how
            to use it responsibly.
          </p>
        }
      />

      <FaqSection
        items={allFaqs}
        eyebrow="Answers"
        title="Everything you might be wondering"
        jsonLd
      />

      <Section className="pb-16">
        <AdSlot format="footer" slotId="faq-bottom" />
      </Section>
    </main>
  );
}
