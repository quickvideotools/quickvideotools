import { Section, SectionHeading } from "@/components/ui/Section";
import { ToolCard } from "@/components/sections/ToolCard";
import { tools } from "@/lib/tools";

export function ToolGrid() {
  return (
    <Section id="tools" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        eyebrow="The toolkit"
        title={
          <>
            Everything you need to <span className="text-gradient">work with video</span>
          </>
        }
        description="A focused set of creator-friendly tools, all in one clean place. More are on the way."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </Section>
  );
}
