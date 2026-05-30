import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import type { Tool } from "@/lib/tools";

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-bright"
      aria-label={`${tool.name} — ${tool.tagline}`}
    >
      <Card interactive glass className="flex h-full flex-col">
        <div className="flex items-start justify-between">
          <span
            className={cn(
              "grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br text-white",
              "shadow-[0_8px_24px_-10px_rgba(34,211,238,0.7)] ring-1 ring-inset ring-white/10",
              tool.accent,
            )}
          >
            <Icon className="h-6 w-6" aria-hidden />
          </span>
          <span className="flex items-center gap-2">
            <span className="rounded-full border border-border bg-base-2/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-dim">
              Soon
            </span>
            <ArrowUpRight className="h-5 w-5 text-muted-dim transition-colors group-hover:text-cyan-bright" aria-hidden />
          </span>
        </div>

        <h3 className="mt-5 text-lg font-semibold tracking-tight text-fg">
          {tool.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{tool.tagline}</p>
      </Card>
    </Link>
  );
}
