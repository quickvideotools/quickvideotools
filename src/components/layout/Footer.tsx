import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { footerNav, site } from "@/lib/site";
import { featuredTools } from "@/lib/tools";

export function Footer() {
  const year = new Date().getFullYear();
  const toolLinks = featuredTools.slice(0, 5);

  return (
    <footer className="mt-auto border-t border-border-soft bg-base-2/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.positioning}. {site.tagline}
            </p>
          </div>

          {/* Popular tools */}
          <div>
            <h2 className="text-sm font-semibold text-fg">Tools</h2>
            <ul className="mt-4 space-y-2.5">
              {toolLinks.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="text-sm text-muted transition-colors hover:text-cyan-bright"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/tools"
                  className="text-sm font-medium text-cyan-bright transition-colors hover:text-cyan"
                >
                  View all tools →
                </Link>
              </li>
            </ul>
          </div>

          {footerNav.map((group) => (
            <div key={group.heading}>
              <h2 className="text-sm font-semibold text-fg">{group.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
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
