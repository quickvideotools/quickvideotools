import type { ReactNode } from "react";
import { FileCheck2, ListChecks, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { AdSlot } from "@/components/ui/AdSlot";
import { DisclaimerNotice } from "@/components/sections/DisclaimerNotice";
import { FaqSection } from "@/components/sections/FaqSection";
import { RelatedTools } from "@/components/sections/RelatedTools";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
import { relatedToolsFor, type Tool } from "@/lib/tools";

const ACTION_LABELS: Record<string, string> = {
  "mp4-to-mp3": "Convert",
  "video-compressor": "Compress",
  "video-trimmer": "Trim",
  "mp4-to-gif": "Create GIF",
  "thumbnail-extractor": "Capture frame",
  "audio-cutter": "Cut audio",
  "video-resizer": "Resize",
  "mov-to-mp4": "Convert",
  "mute-video": "Mute",
  "direct-public-video-url": "Load file",
};

export function ToolPage({
  tool,
  converter,
}: {
  tool: Tool;
  /** Optional real converter UI — replaces the ToolWorkspace placeholder when provided. */
  converter?: ReactNode;
}) {
  const related = relatedToolsFor(tool);

  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="Video tool"
        title={tool.h1}
        crumbs={[
          { name: "Tools", href: "/tools" },
          { name: tool.name, href: `/tools/${tool.slug}` },
        ]}
        description={tool.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      />

      {/* Ad: horizontal, after intro and before the tool area */}
      <Section className="py-6">
        <AdSlot format="banner" slotId={`tool-${tool.slug}-top`} />
      </Section>

      {/* Tool interface (real converter or placeholder) + disclaimer */}
      <Section className="pb-4">
        <div className="mx-auto max-w-2xl">
          {converter ?? (
            <ToolWorkspace
              toolName={tool.name}
              inputMode={tool.inputMode}
              actionLabel={ACTION_LABELS[tool.slug] ?? "Start"}
            />
          )}
          <DisclaimerNotice className="mt-6" />
        </div>
      </Section>

      {/* Supported formats */}
      <Section className="py-12">
        <SectionHeading
          align="left"
          eyebrow="Supported formats"
          title="Formats this tool is built for"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {tool.supportedFormats.map((group) => (
            <Card key={group.label}>
              <div className="flex items-center gap-2 text-sm font-semibold text-fg">
                <FileCheck2 className="h-4 w-4 text-cyan-bright" aria-hidden />
                {group.label}
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-base-2/60 px-3 py-1.5 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* How to use */}
      <Section className="py-12">
        <SectionHeading
          align="left"
          eyebrow="How to use"
          title={`How to use the ${tool.name.toLowerCase()} tool`}
        />
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {tool.steps.map((step, i) => (
            <li key={step.title} className="glass rounded-2xl border border-border-soft p-6">
              <span className="font-mono text-2xl font-semibold text-gradient">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 flex items-center gap-2 text-base font-semibold text-fg">
                <ListChecks className="h-4 w-4 text-cyan-bright" aria-hidden />
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Benefits */}
      <Section className="py-12">
        <SectionHeading
          align="left"
          eyebrow="Benefits"
          title="Why creators will like it"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tool.benefits.map((b) => (
            <Card key={b.title} className="h-full">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-cyan/20 text-cyan-bright ring-1 ring-inset ring-cyan/20">
                <Sparkles className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-semibold text-fg">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {b.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ with structured data (matches visible questions) */}
      <FaqSection
        items={tool.faqs}
        title={`${tool.name} — questions & answers`}
        description="Honest answers about how this tool works and what it's for."
      />

      {/* Ad: in-content, after educational/FAQ content */}
      <Section className="py-6">
        <AdSlot format="in-content" slotId={`tool-${tool.slug}-mid`} />
      </Section>

      {/* Related tools */}
      {related.length > 0 ? (
        <RelatedTools items={related} title="Related video tools" />
      ) : null}
    </main>
  );
}
