import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { AdSlot } from "@/components/ui/AdSlot";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About QuickVideoTools — Creator-First Video Tools",
  description:
    "Learn what QuickVideoTools is, who it's for, and our creator-first, permission-first approach to free online video tools.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="About"
        title="About QuickVideoTools"
        crumbs={[{ name: "About", href: "/about" }]}
        description={
          <p>
            Simple, honest video tools for the files you own — built for
            creators, students, and professionals.
          </p>
        }
      />

      <Section className="py-12">
        <Prose>
          <h2>What QuickVideoTools is</h2>
          <p>
            QuickVideoTools is a growing collection of free online video tools
            designed to run in your web browser. The goal is straightforward: let
            you convert, compress, trim, resize, and tidy up the video files you
            own, without installing heavy software or wading through clutter.
          </p>
          <p>
            We&apos;re building each tool around a clean, tool-first flow — add a
            file, choose what you want to do, and get your result. You can explore
            the full set on the{" "}
            <Link href="/tools">tools page</Link>.
          </p>

          <h2>Who it&apos;s designed for</h2>
          <p>
            QuickVideoTools is for everyday creators and anyone who works with
            their own footage: students saving lecture recordings, hobbyists
            tidying clips, small businesses preparing simple promo videos, and
            professionals who just need a quick, reliable edit. If you have a
            video file and a small task to do with it, this is built for you.
          </p>

          <h2>Creator-first and permission-first</h2>
          <p>
            Two principles guide everything here. <strong>Creator-first</strong>{" "}
            means the tools are designed around your own content and your
            workflow, not around ads or upsells getting in the way.{" "}
            <strong>Permission-first</strong> means we only support files you own
            or have clear permission to process. We do not support private, paid,
            login-protected, DRM-protected, or unauthorized copyrighted media.
          </p>

          <h2>Planned browser-based processing</h2>
          <p>
            Many of the tools you see are marked &quot;coming soon&quot; on
            purpose. We believe in being honest about status: the interfaces are
            ready to preview, and the actual processing is being prepared to run
            in your browser. As each tool becomes functional, we&apos;ll make that
            clear on its page. You can follow along through our{" "}
            <Link href="/blog">blog</Link>.
          </p>

          <h2>No platform affiliation</h2>
          <p>
            {site.name} is an independent project. We are not affiliated with,
            endorsed by, or connected to YouTube, Instagram, TikTok, Facebook,
            Meta, or any other social or media platform. QuickVideoTools is not a
            platform downloader and is not intended for bypassing any
            restrictions. It is simply a toolkit for the media you are permitted
            to use.
          </p>
          <p>
            Questions or feedback? We&apos;d love to hear from you on the{" "}
            <Link href="/contact">contact page</Link>.
          </p>
        </Prose>
      </Section>

      <Section className="pb-16">
        <AdSlot format="footer" slotId="about-bottom" />
      </Section>
    </main>
  );
}
