import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { tools, type Tool } from "@/lib/tools";
import { cn } from "@/lib/cn";

type RelatedToolsProps = {
  /** Optional explicit list; defaults to the first few tools. */
  items?: Tool[];
  title?: string;
  className?: string;
};

export function RelatedTools({
  items,
  title = "Related tools",
  className,
}: RelatedToolsProps) {
  const list = items ?? tools.slice(0, 4);

  return (
    <Section className={cn("py-16 sm:py-20", className)}>
      <SectionHeading eyebrow="Keep exploring" title={title} />

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {list.map((tool) => {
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
  );
}
