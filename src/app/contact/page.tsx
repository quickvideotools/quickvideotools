import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact QuickVideoTools",
  description:
    "Get in touch with QuickVideoTools. Send questions, feedback, or suggestions about our free online video tools.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        crumbs={[{ name: "Contact", href: "/contact" }]}
        description={
          <p>
            Questions, feedback, or ideas for a tool you&apos;d like to see?
            We&apos;d love to hear from you. You may also find a quick answer on
            the <Link href="/faq" className="text-cyan-bright hover:text-cyan">FAQ page</Link>.
          </p>
        }
      />

      <Section className="py-12">
        <div className="mx-auto max-w-2xl">
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
