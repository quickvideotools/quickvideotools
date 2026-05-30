import Link from "next/link";
import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight " +
  "transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-cyan-bright disabled:opacity-50 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-r from-electric to-cyan shadow-[0_8px_30px_-8px_rgba(34,211,238,0.6)] " +
    "hover:shadow-[0_10px_40px_-6px_rgba(34,211,238,0.75)] hover:brightness-110 active:scale-[0.98]",
  secondary:
    "text-fg bg-surface-2/70 border border-border hover:border-cyan/50 hover:bg-surface-2 " +
    "active:scale-[0.98] backdrop-blur",
  ghost: "text-muted hover:text-fg hover:bg-white/5",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

type StyleProps = {
  variant?: Variant;
  size?: Size;
};

export type ButtonProps =
  | (StyleProps &
      React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
  | (StyleProps &
      React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string });

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as React.AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
