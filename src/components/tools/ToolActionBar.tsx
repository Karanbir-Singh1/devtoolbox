"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Copy, Download, RotateCcw, Sparkles, Trash2 } from "lucide-react";
import { cn, downloadTextFile } from "@/lib/utils";
import { trackAnalyticsEvent } from "@/lib/analytics";

interface ToolActionBarProps {
  output?: string;
  onReset: () => void;
  onClear?: () => void;
  onLoadExample?: () => void;
  downloadFilename?: string;
  downloadMimeType?: string;
  copyLabel?: string;
  extraActions?: React.ReactNode;
}

export function ToolActionBar({
  output = "",
  onReset,
  onClear,
  onLoadExample,
  downloadFilename,
  downloadMimeType = "text/plain;charset=utf-8",
  copyLabel = "Copy Output",
  extraActions,
}: ToolActionBarProps) {
  const [copied, setCopied] = useState(false);
  const pathname = usePathname() || "";

  const handleCopy = async () => {
    if (!output) return;
    trackAnalyticsEvent("tool_copy", { page_path: pathname });
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = output;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border/70 pt-4">
      <div className="flex flex-wrap items-center gap-2">
        {extraActions}
        {onLoadExample && (
          <button
            type="button"
            onClick={onLoadExample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-elevated px-3.5 py-2 text-xs font-semibold text-foreground transition-all duration-200 hover:border-titanium/50 hover:bg-muted active:scale-[0.98]"
          >
            <Sparkles className="h-3.5 w-3.5 text-titanium" aria-hidden="true" />
            Load Example
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          disabled={!output}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.98]",
            copied
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : output
              ? "border-primary/30 bg-primary/10 text-primary hover:bg-primary/15"
              : "cursor-not-allowed border-border/50 bg-muted/40 text-muted-foreground"
          )}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Copied to Clipboard
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              {copyLabel}
            </>
          )}
        </button>

        {downloadFilename && (
          <button
            type="button"
            onClick={() => {
              if (!output) return;
              trackAnalyticsEvent("tool_download", {
                page_path: pathname,
                file_ext: downloadFilename.split(".").pop() || "txt",
              });
              downloadTextFile(output, downloadFilename, downloadMimeType);
            }}
            disabled={!output}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.98]",
              output
                ? "border-border bg-secondary/80 text-foreground hover:border-primary/40 hover:bg-muted"
                : "cursor-not-allowed border-border/50 bg-muted/40 text-muted-foreground"
            )}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download
          </button>
        )}

        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:scale-[0.98]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        )}

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:scale-[0.98]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  );
}
