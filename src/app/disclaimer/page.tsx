import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer",
  description:
    "Important disclaimers for QuickVideoTools: no platform affiliation, no support for bypassing restrictions, and your responsibility for lawful use.",
  path: "/disclaimer",
});

const LAST_UPDATED = "May 30, 2026";

export default function DisclaimerPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="Legal"
        title="Disclaimer"
        crumbs={[{ name: "Disclaimer", href: "/disclaimer" }]}
        description={<p>Last updated: {LAST_UPDATED}</p>}
      />

      <Section className="py-12">
        <Prose>
          <h2>No platform affiliation</h2>
          <p>
            {site.name} is an independent project. We are not affiliated with,
            endorsed by, sponsored by, or otherwise connected to YouTube,
            Instagram, TikTok, Facebook, Meta, or any other social or media
            platform. Any platform names are mentioned only for clarity and remain
            the property of their respective owners.
          </p>

          <h2>No bypassing or unauthorized downloads</h2>
          <p>
            The service does not support, enable, or encourage bypassing access
            restrictions or protections, and it is not a tool for unauthorized
            downloads. It is intended only for files and direct public media links
            you own or are permitted to use.
          </p>

          <h2>Features may change during development</h2>
          <p>
            The website is under active development. Tools, content, and features
            shown here may change, be delayed, or be removed without notice. Tools
            labelled &quot;coming soon&quot; are previews and are not functional
            yet.
          </p>

          <h2>Your responsibility for lawful use</h2>
          <p>
            You are responsible for using {site.name} lawfully and for ensuring you
            have the rights and permissions needed for any media you process. We
            accept no responsibility for misuse of the service.
          </p>

          <p>
            For more detail, see our{" "}
            <Link href="/terms">Terms &amp; Conditions</Link> and{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </Prose>
      </Section>
    </main>
  );
}
