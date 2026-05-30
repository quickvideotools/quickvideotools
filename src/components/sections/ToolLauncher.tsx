"use client";

import { useState } from "react";
import { Link2, Upload, Clock } from "lucide-react";
import { UploadArea } from "@/components/ui/UploadArea";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Tab = "upload" | "url";

/**
 * Central premium "tool launcher" placeholder.
 * Honest preview only — controls are disabled because processing is not live yet.
 */
export function ToolLauncher() {
  const [tab, setTab] = useState<Tab>("upload");

  return (
    <div className="relative">
      {/* Gradient halo behind the card */}
      <div
        aria-hidden
        className="absolute -inset-1 -z-10 rounded-[28px] bg-gradient-to-br from-electric/40 to-cyan/40 opacity-40 blur-2xl"
      />

      <div className="glass rounded-[26px] border border-border-soft p-5 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-medium text-fg">Start with your video</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan-bright">
            <Clock className="h-3 w-3" aria-hidden />
            Tools launching soon
          </span>
        </div>

        {/* Tabs */}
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
              tab === "upload"
                ? "bg-surface-2 text-fg shadow"
                : "text-muted hover:text-fg",
            )}
          >
            <Upload className="h-4 w-4" aria-hidden />
            Upload a video
          </button>
          <button
            role="tab"
            aria-selected={tab === "url"}
            onClick={() => setTab("url")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-colors",
              tab === "url"
                ? "bg-surface-2 text-fg shadow"
                : "text-muted hover:text-fg",
            )}
          >
            <Link2 className="h-4 w-4" aria-hidden />
            Paste URL
          </button>
        </div>

        {/* Panels */}
        {tab === "upload" ? (
          <UploadArea
            disabled
            subtitle="Choose a video file you own — MP4, MOV, WebM and more"
            action={
              <Button size="sm" variant="secondary" disabled aria-disabled>
                Select file
              </Button>
            }
          />
        ) : (
          <div className="rounded-3xl border-2 border-dashed border-border bg-base-2/40 p-6">
            <label
              htmlFor="video-url"
              className="mb-2 block text-sm font-medium text-fg"
            >
              Paste a direct public video URL
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                id="video-url"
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
              Direct links to public files you own or are permitted to use only.
            </p>
          </div>
        )}

        <p className="mt-4 text-center text-xs text-muted-dim">
          The launcher is a preview. In-browser processing is coming soon.
        </p>
      </div>
    </div>
  );
}
