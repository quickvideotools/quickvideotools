import * as React from "react";
import { cn } from "@/lib/cn";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Adds a hover lift + accent border glow. Use for interactive cards. */
  interactive?: boolean;
  /** Applies the frosted-glass surface treatment. */
  glass?: boolean;
};

export function Card({
  className,
  interactive = false,
  glass = false,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-border-soft p-6",
        glass ? "glass" : "bg-surface/70",
        interactive &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 " +
            "hover:shadow-[0_20px_60px_-24px_rgba(34,211,238,0.45)]",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
