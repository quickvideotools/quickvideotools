import * as React from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/cn";

type UploadAreaProps = {
  className?: string;
  title?: string;
  subtitle?: string;
  /** Disabled visual state — used while tools are not yet live. */
  disabled?: boolean;
  action?: React.ReactNode;
};

/**
 * Large rounded drop zone for choosing a video file.
 * Presentational only — wiring real file handling comes in a later phase.
 */
export function UploadArea({
  className,
  title = "Upload a video",
  subtitle = "Drag & drop a file you own, or click to browse",
  disabled = false,
  action,
}: UploadAreaProps) {
  return (
    <div
      role="group"
      aria-label={title}
      aria-disabled={disabled || undefined}
      className={cn(
        "group flex flex-col items-center justify-center gap-4 rounded-3xl",
        "border-2 border-dashed border-border bg-base-2/40 px-6 py-10 text-center",
        "transition-colors duration-300",
        !disabled && "hover:border-cyan/50 hover:bg-base-2/70",
        disabled && "opacity-80",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-16 w-16 items-center justify-center rounded-2xl",
          "bg-gradient-to-br from-electric/20 to-cyan/20 text-cyan-bright",
          "ring-1 ring-inset ring-cyan/20 transition-transform duration-300",
          !disabled && "group-hover:scale-105",
        )}
      >
        <UploadCloud className="h-7 w-7" aria-hidden />
      </span>
      <div className="space-y-1">
        <p className="text-base font-medium text-fg">{title}</p>
        <p className="text-sm text-muted">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
