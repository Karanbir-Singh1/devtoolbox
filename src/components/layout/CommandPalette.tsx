"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CornerDownLeft, Search, Sparkles, X } from "lucide-react";
import { TOOLS } from "@/data/tools";
import { ToolIcon } from "@/components/icons/ToolIcon";
import { cn } from "@/lib/utils";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/\s+/g, " ");
    if (!q) {
      return TOOLS.filter((t) => t.popular).concat(TOOLS.filter((t) => !t.popular)).slice(0, 10);
    }
    return TOOLS.filter((tool) => {
      const hay = [
        tool.name,
        tool.shortDescription,
        tool.categoryLabel,
        tool.slug.replace(/-/g, " "),
        ...tool.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return q.split(" ").every((term) => hay.includes(term));
    }).slice(0, 10);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        router.push(`/tools/${results[activeIndex].slug}`);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIndex, router, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick tool launcher"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-dtq-page"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any tool (JSON, Base64, UUID, Password, CSS, Word Counter)..."
            aria-label="Search tools"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear query"
              className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-foreground">No tools found for &quot;{query.trim()}&quot;</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try keywords like JSON, Base64, QR Code, HTML, CSS, Markdown, or UUID.
              </p>
            </div>
          ) : (
            <>
              <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {query.trim() ? `Matches (${results.length})` : "Quick Launch Tools"}
              </p>
              <ul role="listbox">
                {results.map((tool, index) => {
                  const selected = index === activeIndex;
                  return (
                    <li key={tool.slug} role="option" aria-selected={selected}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => {
                          router.push(`/tools/${tool.slug}`);
                          onClose();
                        }}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                          selected
                            ? "bg-primary/15 text-foreground"
                            : "text-muted-foreground hover:bg-muted/60"
                        )}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={cn(
                              "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                              selected
                                ? "border-primary/40 bg-primary/15 text-primary"
                                : "border-border bg-secondary text-muted-foreground"
                            )}
                          >
                            <ToolIcon name={tool.iconName} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-foreground">
                              {tool.name}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {tool.shortDescription}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="hidden sm:inline-block rounded-md border border-border bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                            {tool.categoryLabel}
                          </span>
                          {selected ? (
                            <CornerDownLeft className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5 opacity-40" aria-hidden="true" />
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-secondary/50 px-4 py-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-primary" aria-hidden="true" />
            All 22 utilities run locally in your browser
          </span>
          <span className="hidden sm:inline font-mono">↑↓ Navigate · ↵ Open</span>
        </div>
      </div>
    </div>
  );
}
