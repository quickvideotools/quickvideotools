import * as React from "react";
import { cn } from "@/lib/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  /** Optional leading icon node rendered inside the field. */
  icon?: React.ReactNode;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ className, icon, ...rest }, ref) {
    return (
      <div className="relative flex items-center">
        {icon ? (
          <span className="pointer-events-none absolute left-4 text-muted-dim">
            {icon}
          </span>
        ) : null}
        <input
          ref={ref}
          className={cn(
            "h-12 w-full rounded-xl border border-border bg-base-2/60 text-fg",
            "placeholder:text-muted-dim transition-colors duration-200",
            "focus:border-cyan/60 focus:bg-base-2 focus-visible:outline-none",
            icon ? "pl-11 pr-4" : "px-4",
            className,
          )}
          {...rest}
        />
      </div>
    );
  },
);
