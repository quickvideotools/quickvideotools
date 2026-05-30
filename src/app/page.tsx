import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ToolGrid } from "@/components/sections/ToolGrid";
import { Benefits } from "@/components/sections/Benefits";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FAQ } from "@/components/sections/FAQ";
import { DisclaimerNotice } from "@/components/sections/DisclaimerNotice";
import { BlogCard } from "@/components/sections/BlogCard";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AdSlot } from "@/components/ui/AdSlot";
import { blogPosts } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />

      <main id="main" className="flex-1">
        <Hero />

        <ToolGrid />

        {/* Ad placement 1: banner after featured tools */}
        <Section className="py-2">
          <AdSlot format="banner" slotId="home-after-tools" />
        </Section>

        {/* Safety / acceptable-use disclaimer */}
        <Section className="py-8">
          <DisclaimerNotice />
        </Section>

        <Benefits />

        <HowItWorks />

        {/* From the blog */}
        <Section className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="From the blog"
            title="Tips & guides for creators"
            description="Short, practical reads to help you get more out of your video."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Section>

        {/* Ad placement 2: in-content before FAQ */}
        <Section className="py-2">
          <AdSlot format="in-content" slotId="home-before-faq" />
        </Section>

        <FAQ />

        {/* Ad placement 3: footer banner above the footer */}
        <Section className="py-8">
          <AdSlot format="footer" slotId="home-above-footer" />
        </Section>
      </main>

      <Footer />
    </>
  );
}
