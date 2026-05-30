import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { ToolCard } from "@/components/sections/ToolCard";
import { DisclaimerNotice } from "@/components/sections/DisclaimerNotice";
import { AdSlot } from "@/components/ui/AdSlot";
import { tools } from "@/lib/tools";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "All Video Tools — Free Online Toolkit for Creators",
  description:
    "Browse every QuickVideoTools tool: convert, compress, trim, resize, extract audio, and more. Free, browser-based tools for the videos you own.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="All tools"
        title="Free online video tools for creators"
        crumbs={[{ name: "Tools", href: "/tools" }]}
        description={
          <p>
            A focused, growing toolkit for the video files you own — convert,
            compress, trim, resize, and more. Every tool is being built to run
            in your browser. Processing features are coming soon.
          </p>
        }
      />

      <Section className="py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </Section>

      <Section className="pb-8">
        <DisclaimerNotice />
      </Section>

      <Section className="pb-16">
        <AdSlot format="footer" slotId="tools-index-bottom" />
      </Section>
    </main>
  );
}
