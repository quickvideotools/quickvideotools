import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How QuickVideoTools approaches privacy during its early, pre-launch phase: tools, the contact form, future advertising, and responsible use.",
  path: "/privacy",
});

const LAST_UPDATED = "May 30, 2026";

export default function PrivacyPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        crumbs={[{ name: "Privacy Policy", href: "/privacy" }]}
        description={<p>Last updated: {LAST_UPDATED}</p>}
      />

      <Section className="py-12">
        <Prose>
          <p>
            This Privacy Policy explains how {site.name} (&quot;we&quot;,
            &quot;us&quot;) approaches privacy while the website is in its early,
            pre-launch phase. Because the tools are still being built, this page
            describes our current intentions and will be updated as features go
            live.
          </p>

          <h2>Tools are not processing files yet</h2>
          <p>
            The tools listed on this site are currently shown as
            &quot;coming soon&quot;. They are interface previews and do{" "}
            <strong>not</strong> process, upload, store, or convert your files at
            this time. Selecting a file or pasting a link in a preview does not
            send anything to us.
          </p>

          <h2>Planned browser-based processing</h2>
          <p>
            Our intention is for the functional tools to process your media in
            your browser. When a tool becomes available, its page will clearly
            describe how it handles your files and what, if anything, is sent
            anywhere. We will update this policy at that time so you can make an
            informed choice before using it.
          </p>

          <h2>The contact form</h2>
          <p>
            The form on our{" "}
            <Link href="/contact">contact page</Link> is a preview and is{" "}
            <strong>not functional</strong> yet. Messages are not delivered or
            stored. When we enable it, we will explain what information is
            collected and how it is used.
          </p>

          <h2>Advertising</h2>
          <p>
            We may introduce advertising in the future. If and when we do, it
            will be after obtaining the required approvals and setting up any
            necessary consent mechanisms. The advertisement placeholders you may
            see today do not load any third-party ad code and do not track you.
          </p>

          <h2>Responsible use of content</h2>
          <p>
            QuickVideoTools is intended only for content you own or are permitted
            to process. We do not support private, paid, login-protected,
            DRM-protected, or unauthorized copyrighted media. You are responsible
            for ensuring you have the right to use any file you bring to the
            tools.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            As the site develops, this policy will change to reflect new
            features. Please check back periodically. Questions can be sent
            through our{" "}
            <Link href="/contact">contact page</Link> once it is live.
          </p>
        </Prose>
      </Section>
    </main>
  );
}
