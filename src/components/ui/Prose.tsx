import * as React from "react";
import { cn } from "@/lib/cn";

/**
 * Styled long-form text wrapper for legal/about pages.
 * Targets child elements so plain JSX (h2/h3/p/ul/a/strong) reads well,
 * without pulling in the Tailwind typography plugin.
 */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl text-[15px] leading-relaxed text-muted",
        "[&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-fg sm:[&_h2]:text-2xl",
        "[&_h3]:mt-7 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-fg",
        "[&_p]:mt-4",
        "[&_ul]:mt-4 [&_ul]:space-y-2 [&_ul]:pl-5",
        "[&_li]:list-disc [&_li]:marker:text-cyan-bright",
        "[&_a]:font-medium [&_a]:text-cyan-bright hover:[&_a]:text-cyan [&_a]:underline-offset-2 hover:[&_a]:underline",
        "[&_strong]:font-semibold [&_strong]:text-fg",
        className,
      )}
    >
      {children}
    </div>
  );
}
