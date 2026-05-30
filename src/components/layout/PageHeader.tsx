import * as React from "react";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  align?: "left" | "center";
};

/** Standard inner-page header: breadcrumbs + H1 + intro. */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  align = "left",
}: PageHeaderProps) {
  return (
    <Section className="bg-grid border-b border-border-soft pt-10 pb-12 sm:pt-12">
      {crumbs ? <Breadcrumbs items={crumbs} /> : null}
      <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
        {eyebrow ? (
          <span className="mt-6 inline-flex items-center rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-cyan-bright">
            {eyebrow}
          </span>
        ) : null}
        <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>
        {description ? (
          <div className="mt-4 space-y-3 text-pretty text-base leading-relaxed text-muted">
            {description}
          </div>
        ) : null}
        {children}
      </div>
    </Section>
  );
}
