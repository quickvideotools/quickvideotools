import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

const footerLinks = {
  Tools: tools.slice(0, 5).map((t) => ({
    label: t.name,
    href: `/tools/${t.slug}`,
  })),
  Company: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Benefits", href: "/#benefits" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/#faq" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border-soft bg-base-2/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.positioning}. {site.tagline}
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-fg">{heading}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-cyan-bright"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border-soft pt-6 sm:flex-row">
          <p className="text-xs text-muted-dim">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="max-w-md text-center text-xs text-muted-dim sm:text-right">
            For files or media you own or have permission to process only.
          </p>
        </div>
      </div>
    </footer>
  );
}
