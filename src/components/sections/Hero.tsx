import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ToolLauncher } from "@/components/sections/ToolLauncher";

export function Hero() {
  return (
    <Section className="bg-grid overflow-hidden pt-16 pb-10 sm:pt-20 lg:pt-24">
      {/* Soft floating glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-electric/15 blur-[120px] animate-pulse-glow"
      />

      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
        {/* Copy */}
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-cyan-bright">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Free online video tools for creators
          </span>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-6xl">
            Free Online <span className="text-gradient">Video Tools</span> for
            Creators
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted lg:mx-0">
            Convert your own video files to MP3, compress, trim, and more —
            all processed directly in your browser.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
            <Button href="/tools" size="lg" className="w-full sm:w-auto">
              Explore Tools
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button
              href="/#how-it-works"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <PlayCircle className="h-4 w-4" aria-hidden />
              How It Works
            </Button>
          </div>

          <p className="mt-5 text-sm text-muted-dim">
            No sign-up · Works on mobile &amp; desktop · For files you own
          </p>
        </div>

        {/* Tool launcher */}
        <div className="animate-fade-up [animation-delay:120ms]">
          <ToolLauncher />
        </div>
      </div>
    </Section>
  );
}
