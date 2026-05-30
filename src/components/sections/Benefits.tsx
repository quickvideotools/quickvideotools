import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { benefits } from "@/lib/content";

export function Benefits() {
  return (
    <Section id="benefits" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        eyebrow="Why QuickVideoTools"
        title={
          <>
            Built for creators who want{" "}
            <span className="text-gradient">simple, honest tools</span>
          </>
        }
        description="A premium experience with none of the clutter — made to respect your time and your content."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => {
          const Icon = b.icon;
          return (
            <Card key={b.title} className="h-full">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-cyan/20 text-cyan-bright ring-1 ring-inset ring-cyan/20">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-semibold text-fg">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {b.description}
              </p>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
