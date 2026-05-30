import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "The terms for using QuickVideoTools: acceptable use, your responsibility for ownership and permissions, and how the service may evolve.",
  path: "/terms",
});

const LAST_UPDATED = "May 30, 2026";

export default function TermsPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        crumbs={[{ name: "Terms & Conditions", href: "/terms" }]}
        description={<p>Last updated: {LAST_UPDATED}</p>}
      />

      <Section className="py-12">
        <Prose>
          <p>
            By using {site.name} (&quot;the service&quot;), you agree to these
            terms. The service is in active development, and these terms will be
            updated as features become available.
          </p>

          <h2>Acceptable use</h2>
          <p>
            You agree to use the service lawfully and only for legitimate
            purposes. You must not use it to break any law, infringe anyone&apos;s
            rights, or attempt to disrupt the website.
          </p>

          <h2>Ownership and permissions</h2>
          <p>
            You are solely responsible for ensuring you own, or have explicit
            permission to use, any file or media you process with the service.
            By using a tool, you confirm you have the necessary rights.
          </p>

          <h2>Prohibited media</h2>
          <p>
            The service must not be used with unauthorized copyrighted media, or
            with private, paid, login-protected, or DRM-protected media. It is
            not a platform downloader and must not be used to bypass any access
            restrictions or protections.
          </p>

          <h2>No misleading guarantees</h2>
          <p>
            The service is provided on an &quot;as is&quot; and &quot;as
            available&quot; basis. Tools marked &quot;coming soon&quot; are not
            functional yet. We make no guarantee that any feature will be
            available, error-free, or fit for a particular purpose, and we are not
            liable for outcomes resulting from use of the service.
          </p>

          <h2>Future features and advertising</h2>
          <p>
            We may add optional premium features and advertising in the future.
            Any such additions will be introduced with appropriate notice and, where
            relevant, the required consent. See our{" "}
            <Link href="/privacy">Privacy Policy</Link> for related details.
          </p>

          <h2>Changes to these terms</h2>
          <p>
            We may update these terms as the service evolves. Continued use after
            changes means you accept the updated terms. Please also review our{" "}
            <Link href="/disclaimer">Disclaimer</Link>.
          </p>
        </Prose>
      </Section>
    </main>
  );
}
