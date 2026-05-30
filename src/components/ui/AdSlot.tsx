import { cn } from "@/lib/cn";

type AdFormat = "banner" | "in-content" | "footer";

type AdSlotProps = {
  /** Visual footprint of the placeholder. */
  format?: AdFormat;
  className?: string;
  /** Stable identifier for a future ad unit; not used to load any script yet. */
  slotId?: string;
};

const sizes: Record<AdFormat, string> = {
  banner: "min-h-[90px] md:min-h-[120px]",
  "in-content": "min-h-[160px] md:min-h-[250px]",
  footer: "min-h-[90px] md:min-h-[110px]",
};

/**
 * Reserved, non-clickable advertising placeholder.
 *
 * Intentionally renders NO ad network code. It only holds space and is clearly
 * labelled "Advertisement" so it can never be mistaken for a tool control or a
 * download button. Real ad units are wired up in a later phase.
 */
export function AdSlot({ format = "banner", className, slotId }: AdSlotProps) {
  return (
    <div
      role="complementary"
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={cn(
        "flex w-full select-none flex-col items-center justify-center gap-1 rounded-2xl",
        "border border-dashed border-border/70 bg-surface/30 text-center",
        sizes[format],
        className,
      )}
    >
      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-dim">
        Advertisement
      </span>
      <span className="text-xs text-muted-dim/70">Ad space reserved</span>
    </div>
  );
}
