import { FaqSection } from "@/components/sections/FaqSection";
import { faqs } from "@/lib/content";

/** Homepage FAQ section. */
export function FAQ() {
  return (
    <FaqSection
      items={faqs}
      description="Quick answers about what QuickVideoTools is — and what it isn't."
    />
  );
}
