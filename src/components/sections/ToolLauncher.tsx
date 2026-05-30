import { Link2 } from "lucide-react";
import { Mp4ToMp3ConverterLoader } from "@/components/tools/Mp4ToMp3ConverterLoader";

/**
 * Homepage hero panel — wraps the live MP4→MP3 converter.
 *
 * The converter component is intentionally rendered via Mp4ToMp3ConverterLoader
 * (next/dynamic, ssr:false) so the 31 MB FFmpeg WASM is never evaluated during
 * server-side rendering.
 *
 * "Paste URL" import is not implemented yet; it is clearly labelled as
 * "Coming soon" so users are never misled.
 */
export function ToolLauncher() {
  return (
    <div className="flex flex-col gap-3">
      {/* Live MP4→MP3 converter */}
      <Mp4ToMp3ConverterLoader />

      {/* Paste URL — future feature, not yet implemented */}
      <div
        aria-disabled="true"
        className="flex items-center gap-2.5 rounded-2xl border border-border-soft bg-base-2/40 px-4 py-3 opacity-60 select-none"
      >
        <Link2 className="h-4 w-4 shrink-0 text-muted-dim" aria-hidden />
        <span className="text-sm text-muted-dim">Paste URL import</span>
        <span className="ml-auto rounded-full border border-border bg-surface/60 px-2.5 py-0.5 text-xs text-muted-dim">
          Coming soon
        </span>
      </div>
    </div>
  );
}
