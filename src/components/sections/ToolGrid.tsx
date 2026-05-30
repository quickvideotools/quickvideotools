import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ToolCard } from "@/components/sections/ToolCard";
import { featuredTools, type Tool } from "@/lib/tools";

type ToolGridProps = {
  /** Defaults to the featured homepage set. */
  items?: Tool[];
  showViewAll?: boolean;
  heading?: boolean;
};

export function ToolGrid({
  items = featuredTools,
  showViewAll = true,
  heading = true,
}: ToolGridProps) {
  return (
    <Section id="tools" className="scroll-mt-24 py-16 sm:py-20">
      {heading ? (
        <SectionHeading
          eyebrow="The toolkit"
          title={
            <>
              Everything you need to{" "}
              <span className="text-gradient">work with video</span>
            </>
          }
          description="A focused set of creator-friendly tools, all in one clean place. More are on the way."
        />
      ) : null}

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      {showViewAll ? (
        <div className="mt-10 flex justify-center">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-5 py-2.5 text-sm font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-cyan/40"
          >
            View all tools
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      ) : null}
    </Section>
  );
}
