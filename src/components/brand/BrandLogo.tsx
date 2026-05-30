import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

type BrandLogoProps = {
  className?: string;
  /** Hide the wordmark and show only the icon mark. */
  iconOnly?: boolean;
  /** Render as a plain element instead of a link to the homepage. */
  asLink?: boolean;
};

/**
 * Brand wordmark for QuickVideoTools.
 *
 * Renders a self-contained gradient icon mark + text wordmark so the site always
 * looks finished. To swap in the real artwork later, replace the inline <svg>
 * mark below with a next/image pointing at /brand/quickvideotools-logo.png.
 */
export function BrandLogo({
  className,
  iconOnly = false,
  asLink = true,
}: BrandLogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-electric to-cyan shadow-[0_6px_20px_-6px_rgba(34,211,238,0.7)]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9.5 8.5l6 3.5-6 3.5z" fill="currentColor" stroke="none" />
          <rect x="3" y="4" width="18" height="16" rx="4" />
        </svg>
      </span>
      {!iconOnly && (
        <span className="text-lg font-semibold tracking-tight text-fg">
          Quick<span className="text-gradient">Video</span>Tools
        </span>
      )}
    </span>
  );

  if (!asLink) return content;

  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-bright"
    >
      {content}
    </Link>
  );
}
