"use client";

import { useState } from "react";
import { Link2, Upload, Clock } from "lucide-react";
import { UploadArea } from "@/components/ui/UploadArea";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Tab = "upload" | "url";

type ToolWorkspaceProps = {
  toolName: string;
  inputMode: "upload" | "url" | "both";
  /** Label for the primary (disabled) action, e.g. "Convert", "Compress". */
  actionLabel?: string;
};

/**
 * Premium tool-interface placeholder used on every tool page.
 * Matches the homepage launcher style. All controls are disabled because
 * in-browser processing is not live yet — clearly labelled as coming soon.
 */
export function ToolWorkspace({
  toolName,
  inputMode,
  actionLabel = "Start",
}: ToolWorkspaceProps) {
  const showTabs = inputMode === "both";
  const [tab, setTab] = useState<Tab>(inputMode === "url" ? "url" : "upload");

  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-1 -z-10 rounded-[28px] bg-gradient-to-br from-electric/35 to-cyan/35 opacity-40 blur-2xl"
      />

      <div className="glass rounded-[26px] border border-border-soft p-5 shadow-2xl sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-fg">{toolName}</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan-bright">
            <Clock className="h-3 w-3" aria-hidden />
            Processing feature coming soon
          </span>
        </div>

        {showTabs && (
          <div
            role="tablist"
            aria-label="Choose input method"
            className="mb-4 grid grid-cols-2 gap-1 rounded-2xl border border-border-soft bg-base-2/60 p-1"
          >
            <button
              role="tab"
              aria-selected={tab === "upload"}
              onClick={() => setTab("upload")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-colors",
                tab === "upload" ? "bg-surface-2 text-fg shadow" : "text-muted hover:text-fg",
              )}
            >
              <Upload className="h-4 w-4" aria-hidden />
              Upload
            </button>
            <button
              role="tab"
              aria-selected={tab === "url"}
              onClick={() => setTab("url")}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-colors",
                tab === "url" ? "bg-surface-2 text-fg shadow" : "text-muted hover:text-fg",
              )}
            >
              <Link2 className="h-4 w-4" aria-hidden />
              Paste URL
            </button>
          </div>
        )}

        {tab === "upload" ? (
          <UploadArea
            disabled
            subtitle="Choose a file you own — controls activate when processing goes live"
            action={
              <Button size="sm" variant="secondary" disabled aria-disabled>
                Select file
              </Button>
            }
          />
        ) : (
          <div className="rounded-3xl border-2 border-dashed border-border bg-base-2/40 p-6">
            <label htmlFor="tool-url" className="mb-2 block text-sm font-medium text-fg">
              Paste a direct public video URL
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                id="tool-url"
                type="url"
                inputMode="url"
                disabled
                placeholder="https://example.com/my-clip.mp4"
                icon={<Link2 className="h-4 w-4" aria-hidden />}
              />
              <Button disabled aria-disabled className="shrink-0">
                Load
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-dim">
              Direct links to files you own or are permitted to use only.
            </p>
          </div>
        )}

        <div className="mt-4 flex items-center justify-center">
          <Button disabled aria-disabled size="lg" className="w-full sm:w-auto">
            {actionLabel}
          </Button>
        </div>

        <p className="mt-3 text-center text-xs text-muted-dim">
          This interface is a preview. In-browser processing is being prepared.
        </p>
      </div>
    </div>
  );
}
