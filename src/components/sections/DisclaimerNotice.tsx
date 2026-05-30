import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Visible legal/safety notice clarifying acceptable use.
 * Must stay prominent on the homepage.
 */
export function DisclaimerNotice({ className }: { className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-4 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-5",
        className,
      )}
    >
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-inset ring-amber-400/25">
        <ShieldAlert className="h-5 w-5" aria-hidden />
      </span>
      <div>
        <p className="text-sm font-semibold text-fg">Responsible use</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Use these tools only for files or media you own or have permission to
          process. We do not support private, paid, login-protected,
          DRM-protected, or unauthorized copyrighted media downloads.
        </p>
      </div>
    </div>
  );
}
