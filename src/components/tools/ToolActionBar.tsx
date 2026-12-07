"use client";

import React, { useState } from "react";
import { Check, Copy, Download, RotateCcw, Sparkles } from "lucide-react";
import { cn, downloadTextFile } from "@/lib/utils";

interface ToolActionBarProps {
  output?: string;
  onReset: () => void;
  onLoadExample?: () => void;
  downloadFilename?: string;
  downloadMimeType?: string;
  copyLabel?: string;
  extraActions?: React.ReactNode;
}

export function ToolActionBar({
  output = "",
  onReset,
  onLoadExample,
  downloadFilename,
  downloadMimeType = "text/plain;charset=utf-8",
  copyLabel = "Copy Output",
  extraActions,
}: ToolActionBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for older clipboard contexts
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
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {extraActions}
        {onLoadExample && (
          <button
            type="button"
            onClick={onLoadExample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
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
            "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
            output
              ? "border-border bg-secondary text-foreground hover:bg-muted"
              : "border-border/50 bg-muted/40 text-muted-foreground cursor-not-allowed"
          )}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              Copied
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
            onClick={() => output && downloadTextFile(output, downloadFilename, downloadMimeType)}
            disabled={!output}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
              output
                ? "border-border bg-secondary text-foreground hover:bg-muted"
                : "border-border/50 bg-muted/40 text-muted-foreground cursor-not-allowed"
            )}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download
          </button>
        )}

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  );
}
