import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main" className="flex-1">
      <Section className="bg-grid flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="font-mono text-6xl font-semibold text-gradient">404</span>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-pretty text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button href="/tools" variant="secondary">
            Browse all tools
          </Button>
        </div>
      </Section>
    </main>
  );
}
