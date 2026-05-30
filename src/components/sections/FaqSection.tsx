import { Section, SectionHeading } from "@/components/ui/Section";
import { FaqAccordion, type FaqAccordionItem } from "@/components/sections/FaqAccordion";
import { JsonLd, faqJsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/cn";

type FaqSectionProps = {
  items: FaqAccordionItem[];
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Emit FAQPage structured data for these (visible) questions. */
  jsonLd?: boolean;
  className?: string;
  /** Narrower container for inline page sections. */
  compact?: boolean;
};

/**
 * Reusable FAQ block: heading + accordion + optional FAQPage JSON-LD.
 * Structured data is only emitted when the matching FAQs are visible here.
 */
export function FaqSection({
  items,
  id = "faq",
  eyebrow = "FAQ",
  title = "Frequently asked questions",
  description,
  jsonLd = true,
  className,
  compact = false,
}: FaqSectionProps) {
  return (
    <Section id={id} className={cn("scroll-mt-24 py-16 sm:py-20", className)}>
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        align={compact ? "left" : "center"}
      />
      <div className={cn("mt-10", compact ? "max-w-3xl" : "mx-auto max-w-3xl")}>
        <FaqAccordion items={items} />
      </div>
      {jsonLd ? <JsonLd data={faqJsonLd(items)} /> : null}
    </Section>
  );
}
