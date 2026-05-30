"use client";

import {
  type DragEvent,
  useState,
  useRef,
  useCallback,
  useEffect,
  useId,
} from "react";
import {
  UploadCloud,
  Download,
  RefreshCw,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Phase =
  | { status: "idle" }
  | { status: "file-selected"; file: File }
  | { status: "loading-ffmpeg"; file: File }
  | { status: "converting"; file: File; progress: number }
  | { status: "done"; file: File; outputUrl: string; outputName: string }
  | { status: "error"; file: File | null; message: string; retryable: boolean };

// ---------------------------------------------------------------------------
// Constants — all paths are same-origin (public/ffmpeg/)
// ---------------------------------------------------------------------------

/** The same-origin worker created by scripts/copy-ffmpeg-assets.mjs */
const WORKER_URL = "/ffmpeg/worker.js";

/**
 * Single-thread @ffmpeg/core assets served from public/ffmpeg/.
 * These are copied from node_modules/@ffmpeg/core/dist/esm/ by
 * `npm run copy-ffmpeg` (which runs automatically before dev/build).
 *
 * Serving from the same origin avoids:
 *   • CDN availability / latency uncertainty
 *   • CORS / COEP cross-origin complications
 *   • Cross-origin dynamic-import restrictions inside the worker
 */
const CORE_JS_URL = "/ffmpeg/ffmpeg-core.js";
const CORE_WASM_URL = "/ffmpeg/ffmpeg-core.wasm";

/** Max time to wait for the worker to confirm the engine is loaded. */
const ENGINE_LOAD_TIMEOUT_MS = 30_000;

/** Max video file size this tool supports. */
const MAX_BYTES = 100 * 1024 * 1024; // 100 MB

const ACCEPT = ".mp4,.mov,.webm";

// ---------------------------------------------------------------------------
// FFmpeg singleton — created once, reused across conversions in the same tab
// ---------------------------------------------------------------------------

let ffmpegInstance: import("@ffmpeg/ffmpeg").FFmpeg | null = null;
let ffmpegLoaded = false;

/** Clears the singleton so the next call to getFFmpeg() re-initialises it. */
function resetSingleton() {
  if (ffmpegInstance) {
    try {
      ffmpegInstance.terminate();
    } catch {
      // ignore; may already be terminated
    }
  }
  ffmpegInstance = null;
  ffmpegLoaded = false;
}

async function getFFmpeg(): Promise<import("@ffmpeg/ffmpeg").FFmpeg> {
  if (ffmpegInstance && ffmpegLoaded) return ffmpegInstance;

  // Dynamic import keeps the large @ffmpeg/ffmpeg package out of the initial
  // JS bundle — it is only loaded when the user first clicks "Convert".
  const { FFmpeg } = await import("@ffmpeg/ffmpeg");

  // toBlobURL fetches each asset and returns a same-origin blob: URL.
  //
  // WHY THIS IS REQUIRED:
  //   @ffmpeg/ffmpeg 0.12.x creates the worker with:
  //     new Worker(new URL(classWorkerURL, import.meta.url), { type: "module" })
  //   When the library is bundled by Turbopack (Next.js 16), `import.meta.url`
  //   inside the resulting chunk is `undefined`.  Evaluating
  //     new URL('/ffmpeg/worker.js', undefined)
  //   converts `undefined` to the string "undefined", which is not a valid URL
  //   base, so the URL constructor throws a TypeError synchronously.  That
  //   propagates out of ff.load() before any network request is made —
  //   explaining both the immediate failure and the absence of /ffmpeg/* requests
  //   in the Network tab.
  //
  //   Blob URLs are absolute (scheme + origin already encoded); passing one as
  //   classWorkerURL means new URL(blobUrl, undefined) simply returns the blob
  //   URL unchanged — the broken import.meta.url is never consulted.
  //
  //   The same treatment for coreURL / wasmURL ensures the Emscripten runtime
  //   inside the worker can always locate the WASM, independent of whatever
  //   base URL it would otherwise derive from its own import.meta.url.
  const { toBlobURL } = await import("@ffmpeg/util");

  const ff = new FFmpeg();

  // Always surface FFmpeg internal log messages in the browser console.
  // These show exactly what FFmpeg is doing and any errors it encounters,
  // which is essential for diagnosing conversion failures.
  ff.on("log", ({ message }) => {
    console.log("[FFmpeg]", message);
  });

  // Fetch all three assets in parallel.  Each call downloads the file and
  // wraps it in a same-origin blob: URL.
  const [classWorkerURL, coreURL, wasmURL] = await Promise.all([
    toBlobURL(WORKER_URL, "text/javascript"),
    toBlobURL(CORE_JS_URL, "text/javascript"),
    toBlobURL(CORE_WASM_URL, "application/wasm"),
  ]);

  const loadWithTimeout = Promise.race([
    ff.load({ classWorkerURL, coreURL, wasmURL }),
    new Promise<never>((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(
              `Engine load timed out after ${ENGINE_LOAD_TIMEOUT_MS / 1000} s. ` +
                "Please reload the page and try again.",
            ),
          ),
        ENGINE_LOAD_TIMEOUT_MS,
      ),
    ),
  ]);

  try {
    await loadWithTimeout;
  } catch (err) {
    // Always surface the raw exception — visible in the browser DevTools
    // console even in production, so users can paste it into a bug report.
    console.error("FFmpeg load failed:", err);
    throw err; // re-throw so the component's catch block handles it
  } finally {
    // Revoke blob URLs immediately — the worker has already streamed or
    // compiled everything it needs; holding these blobs any longer wastes RAM.
    URL.revokeObjectURL(classWorkerURL);
    URL.revokeObjectURL(coreURL);
    URL.revokeObjectURL(wasmURL);
  }

  ffmpegInstance = ff;
  ffmpegLoaded = true;
  return ff;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function Mp4ToMp3Converter() {
  const [phase, setPhase] = useState<Phase>({ status: "idle" });
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputUrlRef = useRef<string | null>(null);
  const inputId = useId();

  const revokeOutputUrl = useCallback(() => {
    if (outputUrlRef.current) {
      URL.revokeObjectURL(outputUrlRef.current);
      outputUrlRef.current = null;
    }
  }, []);

  useEffect(() => () => revokeOutputUrl(), [revokeOutputUrl]);

  // ---------------------------------------------------------------------------
  // File validation
  // ---------------------------------------------------------------------------

  function validateFile(file: File): string | null {
    if (file.size > MAX_BYTES) {
      return "Files larger than 100 MB are not supported in the free browser-based version.";
    }
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!["mp4", "mov", "webm"].includes(ext)) {
      return "Please select an MP4, MOV, or WebM file.";
    }
    return null;
  }

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const file = files[0];
    const err = validateFile(file);
    if (err) {
      setPhase({ status: "error", file: null, message: err, retryable: false });
      return;
    }
    setPhase({ status: "file-selected", file });
  }

  // ---------------------------------------------------------------------------
  // Drag-and-drop
  // ---------------------------------------------------------------------------

  function onDragEnter(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setIsDragging(true);
  }
  function onDragLeave(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setIsDragging(false);
  }
  function onDragOver(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
  }
  function onDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }

  // ---------------------------------------------------------------------------
  // Conversion
  // ---------------------------------------------------------------------------

  async function startConversion(file: File) {
    revokeOutputUrl();
    setPhase({ status: "loading-ffmpeg", file });

    let ff: import("@ffmpeg/ffmpeg").FFmpeg;
    try {
      ff = await getFFmpeg();
    } catch (err) {
      const raw = err instanceof Error ? err.message : String(err);
      const userMsg = raw.includes("timed out")
        ? `Engine timed out loading (${ENGINE_LOAD_TIMEOUT_MS / 1000} s). ` +
          "Please reload the page and try again."
        : "The conversion engine could not be loaded. " +
          "Try reloading the page. If the problem persists, open the browser " +
          "console (F12) and check for errors under the Network or Console tab.";

      setPhase({ status: "error", file, message: userMsg, retryable: true });
      return;
    }

    // Use absolute paths rooted at / in the Emscripten MEMFS.
    // Relative paths (e.g. "input.mp4") are resolved against the WASM
    // process's CWD, which may differ from the FS root; absolute paths
    // guarantee every operation — writeFile, the FFmpeg command, readFile,
    // and deleteFile — all address the same location.
    // The safe fixed basename is derived only from the validated extension,
    // never from the user's original filename.
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "mp4";
    const inputPath = `/input.${ext}`; // e.g. /input.mp4
    const outputPath = "/output.mp3";

    setPhase({ status: "converting", file, progress: 0 });

    const onProgress = ({ progress }: { progress: number }) => {
      setPhase((prev) =>
        prev.status === "converting"
          ? { ...prev, progress: Math.min(Math.round(progress * 100), 100) }
          : prev,
      );
    };

    ff.on("progress", onProgress);

    // Capture every log line emitted during this conversion so we can
    // distinguish specific failure modes (e.g. video-only files) from
    // generic encoding errors.
    const ffmpegLogs: string[] = [];
    const captureLog = ({ message }: { message: string }) => {
      ffmpegLogs.push(message);
    };
    ff.on("log", captureLog);

    try {
      const { fetchFile } = await import("@ffmpeg/util");

      // ── Step 1: write input to virtual FS ──────────────────────────────
      if (process.env.NODE_ENV === "development") {
        console.log("[FFmpeg] writing input file:", inputPath);
      }
      await ff.writeFile(inputPath, await fetchFile(file));

      // ── Step 2: run FFmpeg ──────────────────────────────────────────────
      if (process.env.NODE_ENV === "development") {
        console.log("[FFmpeg] running ffmpeg command");
      }
      const exitCode = await ff.exec([
        "-i",   inputPath,
        "-vn",                 // drop video stream, output audio only
        "-c:a", "libmp3lame",  // explicit LAME MP3 encoder (compiled into core)
        "-q:a", "2",           // VBR quality 2 ≈ 190 kbps avg (0 best → 9 worst)
        "-ar",  "44100",       // 44.1 kHz sample rate
        "-ac",  "2",           // stereo
        outputPath,
      ]);

      // A non-zero exit code means FFmpeg failed to produce output.mp3.
      // Check this explicitly so we throw a meaningful error rather than
      // letting the subsequent readFile raise a cryptic ErrnoError (ENOENT).
      if (exitCode !== 0) {
        // Check captured logs for the specific "no audio track" case.
        // FFmpeg prints "Output file #0 does not contain any stream" when
        // every input stream is dropped (e.g. video-only file + -vn flag).
        const noAudio = ffmpegLogs.some((m) =>
          m.includes("does not contain any stream"),
        );
        if (noAudio) {
          throw new Error("NO_AUDIO_STREAM");
        }
        throw new Error(
          `FFmpeg exited with code ${exitCode}. ` +
            "Open the browser console (F12 → Console) to read the FFmpeg log.",
        );
      }

      // ── Step 3: read output from virtual FS ────────────────────────────
      if (process.env.NODE_ENV === "development") {
        console.log("[FFmpeg] reading output file:", outputPath);
      }
      const rawData = await ff.readFile(outputPath);
      // readFile returns Uint8Array<ArrayBufferLike>; copying into a fresh
      // Uint8Array gives a plain-ArrayBuffer-backed version that the Blob
      // constructor accepts without TypeScript errors.
      const data =
        typeof rawData === "string"
          ? new TextEncoder().encode(rawData)
          : new Uint8Array(rawData);

      const blob = new Blob([data], { type: "audio/mpeg" });
      const url = URL.createObjectURL(blob);
      outputUrlRef.current = url;

      // ── Step 4: clean up virtual FS ────────────────────────────────────
      // Must not throw — cleanup failure must never obscure a successful
      // conversion or prevent the download from being offered to the user.
      if (process.env.NODE_ENV === "development") {
        console.log("[FFmpeg] cleaning temporary files");
      }
      await ff.deleteFile(inputPath).catch(() => {});
      await ff.deleteFile(outputPath).catch(() => {});

      const outputName = file.name.replace(/\.[^.]+$/, "") + ".mp3";
      setPhase({ status: "done", file, outputUrl: url, outputName });
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.error("[FFmpeg] conversion error:", err);
      }
      const msg = err instanceof Error ? err.message : String(err);
      setPhase({
        status: "error",
        file,
        message:
          msg === "NO_AUDIO_STREAM"
            ? "This video does not contain an audio track, so an MP3 file cannot be created. Please upload a video with sound."
            : msg.includes("exited with code")
            ? "Conversion failed. FFmpeg could not encode this file. " +
              "Open the browser console (F12 → Console) for the FFmpeg log."
            : "Conversion failed. The file may be corrupted or use an unsupported " +
              "codec. Try a different file.",
        retryable: false,
      });
    } finally {
      ff.off("progress", onProgress);
      ff.off("log", captureLog);
    }
  }

  function reset() {
    revokeOutputUrl();
    setPhase({ status: "idle" });
    if (inputRef.current) inputRef.current.value = "";
  }

  function retryWithFile(file: File) {
    resetSingleton(); // force fresh engine load on retry
    startConversion(file);
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="relative">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute -inset-1 -z-10 rounded-[28px] bg-gradient-to-br from-electric/35 to-cyan/35 opacity-40 blur-2xl"
      />

      <div className="glass rounded-[26px] border border-border-soft p-5 shadow-2xl sm:p-6">
        {/* Header row */}
        <div className="mb-5 flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-fg">MP4 → MP3 Converter</p>
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <span className="relative flex h-1.5 w-1.5" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Free · In-browser
          </span>
        </div>

        {/* ─── IDLE / ERROR: drop zone ─────────────────────────────────── */}
        {(phase.status === "idle" || phase.status === "error") && (
          <>
            <label
              htmlFor={inputId}
              onDragEnter={onDragEnter}
              onDragLeave={onDragLeave}
              onDragOver={onDragOver}
              onDrop={onDrop}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-4 rounded-3xl",
                "border-2 border-dashed px-6 py-10 text-center transition-colors duration-300",
                "focus-within:border-cyan/60 focus-within:outline-none",
                isDragging
                  ? "border-cyan/60 bg-cyan/5"
                  : "border-border bg-base-2/40 hover:border-cyan/40 hover:bg-base-2/60",
              )}
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-electric/20 to-cyan/20 text-cyan-bright ring-1 ring-inset ring-cyan/20">
                <UploadCloud className="h-7 w-7" aria-hidden />
              </span>
              <div className="space-y-1">
                <p className="text-base font-medium text-fg">
                  {isDragging ? "Release to upload" : "Drop your video here"}
                </p>
                <p className="text-sm text-muted">MP4, MOV or WebM · up to 100 MB</p>
              </div>
              <span className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-surface-2/70 px-4 text-sm font-medium text-fg backdrop-blur transition-colors hover:border-cyan/50 hover:bg-surface-2">
                Select file
              </span>
            </label>

            <input
              ref={inputRef}
              id={inputId}
              type="file"
              accept={ACCEPT}
              className="sr-only"
              onChange={(e) => handleFiles(e.target.files)}
            />

            {/* Error notice + optional retry */}
            {phase.status === "error" && (
              <div className="mt-4 flex flex-col gap-3">
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-red-500/25 bg-red-500/[0.08] p-4"
                >
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
                    aria-hidden
                  />
                  <p className="text-sm text-red-300">{phase.message}</p>
                </div>

                {phase.retryable && phase.file && (
                  <div className="flex justify-center">
                    <Button
                      variant="secondary"
                      onClick={() => retryWithFile(phase.file!)}
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden />
                      Retry with same file
                    </Button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* ─── FILE SELECTED ───────────────────────────────────────────── */}
        {phase.status === "file-selected" && (
          <>
            <FileInfoCard file={phase.file} onRemove={reset} />
            <div className="mt-5 flex justify-center">
              <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => startConversion(phase.file)}
              >
                Convert to MP3
              </Button>
            </div>
          </>
        )}

        {/* ─── ENGINE LOADING ──────────────────────────────────────────── */}
        {phase.status === "loading-ffmpeg" && (
          <div
            className="flex flex-col items-center justify-center gap-4 py-10"
            role="status"
            aria-live="polite"
          >
            <Loader2
              className="h-10 w-10 animate-spin text-cyan-bright"
              aria-hidden
            />
            <p className="text-sm font-medium text-muted">
              Loading conversion engine…
            </p>
            <p className="text-xs text-muted-dim">
              First use only · runs entirely in your browser
            </p>
          </div>
        )}

        {/* ─── CONVERTING ──────────────────────────────────────────────── */}
        {phase.status === "converting" && (
          <ConvertingState file={phase.file} progress={phase.progress} />
        )}

        {/* ─── DONE ────────────────────────────────────────────────────── */}
        {phase.status === "done" && (
          <DoneState
            file={phase.file}
            outputUrl={phase.outputUrl}
            outputName={phase.outputName}
            onReset={reset}
          />
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function FileInfoCard({ file, onRemove }: { file: File; onRemove: () => void }) {
  const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border-soft bg-base-2/60 px-4 py-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric/20 to-cyan/20 text-cyan-bright ring-1 ring-inset ring-cyan/20">
        <UploadCloud className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-fg">{file.name}</p>
        <p className="text-xs text-muted">{sizeMB} MB</p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="shrink-0 rounded-lg p-1.5 text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-bright"
        aria-label="Remove file and start over"
      >
        <RefreshCw className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}

function ConvertingState({ file, progress }: { file: File; progress: number }) {
  return (
    <div className="flex flex-col gap-5 py-4" role="status" aria-live="polite">
      <div className="flex items-center gap-3">
        <Loader2
          className="h-5 w-5 shrink-0 animate-spin text-cyan-bright"
          aria-hidden
        />
        <p className="truncate text-sm font-medium text-fg">
          Converting <span className="text-muted">{file.name}</span>…
        </p>
      </div>

      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Conversion progress"
        className="overflow-hidden rounded-full bg-base-2/60"
      >
        <div
          className="h-2 rounded-full bg-gradient-to-r from-electric to-cyan transition-[width] duration-300"
          style={{ width: `${Math.max(progress, 3)}%` }}
        />
      </div>

      <p className="text-center text-xs text-muted">
        {progress}% — processing locally in your browser
      </p>
    </div>
  );
}

function DoneState({
  file,
  outputUrl,
  outputName,
  onReset,
}: {
  file: File;
  outputUrl: string;
  outputName: string;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* Success banner */}
      <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.08] p-4">
        <CheckCircle2
          className="h-5 w-5 shrink-0 text-emerald-400"
          aria-hidden
        />
        <div className="min-w-0">
          <p className="text-sm font-medium text-fg">Conversion complete</p>
          <p className="mt-0.5 truncate text-xs text-muted">
            {file.name} → {outputName}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={outputUrl}
          download={outputName}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5",
            "bg-gradient-to-r from-electric to-cyan text-sm font-medium text-white",
            "shadow-[0_8px_30px_-8px_rgba(34,211,238,0.6)] transition-all",
            "hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-bright",
          )}
        >
          <Download className="h-4 w-4" aria-hidden />
          Download MP3
        </a>
        <Button variant="secondary" onClick={onReset}>
          <RefreshCw className="h-4 w-4" aria-hidden />
          Convert another
        </Button>
      </div>

      {/* Privacy notice */}
      <p className="rounded-xl border border-border bg-base-2/40 px-4 py-3 text-xs leading-relaxed text-muted">
        Your file is processed locally in your browser and is not uploaded to
        QuickVideoTools servers.
      </p>
    </div>
  );
}
