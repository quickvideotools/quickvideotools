import { Section, SectionHeading } from "@/components/ui/Section";
import { steps } from "@/lib/content";

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        eyebrow="How it works"
        title={
          <>
            From file to finished in{" "}
            <span className="text-gradient">three steps</span>
          </>
        }
        description="A straightforward, tool-first flow designed to keep you moving."
      />

      <ol className="mt-12 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.step} className="relative">
            <div className="glass h-full rounded-2xl border border-border-soft p-6">
              <div className="flex items-center gap-3">
                <span className="bg-gradient-to-br from-electric to-cyan bg-clip-text font-mono text-3xl font-semibold text-transparent">
                  {s.step}
                </span>
                {i < steps.length - 1 ? (
                  <span
                    aria-hidden
                    className="hidden h-px flex-1 bg-gradient-to-r from-border to-transparent md:block"
                  />
                ) : null}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-fg">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {s.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
