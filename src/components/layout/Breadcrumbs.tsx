import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";

export type Crumb = { name: string; href: string };

/**
 * Accessible breadcrumb trail for inner pages, with BreadcrumbList JSON-LD.
 * Always prepends Home; the final crumb is rendered as the current page.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ name: "Home", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-muted">
        {trail.map((crumb, i) => {
          const isLast = i === trail.length - 1;
          return (
            <li key={crumb.href} className="flex items-center gap-1.5">
              {i > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 text-muted-dim"
                  aria-hidden
                />
              )}
              {isLast ? (
                <span aria-current="page" className="text-fg">
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-cyan-bright"
                >
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <JsonLd
        data={breadcrumbJsonLd(
          trail.map((c) => ({ name: c.name, url: `${site.url}${c.href === "/" ? "" : c.href}` })),
        )}
      />
    </nav>
  );
}
