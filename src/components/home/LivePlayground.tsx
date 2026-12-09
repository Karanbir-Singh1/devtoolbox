"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Binary,
  Braces,
  Check,
  Copy,
  FileCode2,
  RotateCcw,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  encodeBase64Utf8,
  extractJsonErrorLocation,
  minifyCssCode,
  sortObjectKeysDeep,
} from "@/lib/tools/developer";
import { cn } from "@/lib/utils";

type PlaygroundMode = "json" | "base64" | "css";

const DEFAULT_INPUTS: Record<PlaygroundMode, string> = {
  json: '{"project":"DevTool.quest","version":2,"privacy":{"uploads":false,"clientSide":true},"features":["JSON Formatter","Base64 UTF-8","UUID v4","QR Generator"],"latencyMs":0}',
  base64: "DevTool.quest — Format, validate & transform locally in UTF-8 🚀",
  css: `/* Primary button styling */
.dtq-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border-radius: 0.75rem;
  background: linear-gradient(115deg, #2563eb, #7c3aed);
  color: #ffffff;
}`,
};

function renderHighlightedJson(code: string) {
  const tokenRegex =
    /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;

  return code.split("\n").map((line, lineIdx) => {
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    tokenRegex.lastIndex = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          <span key={`${lineIdx}-p-${lastIndex}`} className="tok-punct">
            {line.slice(lastIndex, match.index)}
          </span>
        );
      }
      const token = match[0];
      let cls = "tok-number";
      if (token.startsWith('"')) {
        cls = token.endsWith(":") ? "tok-key" : "tok-string";
      } else if (token === "true" || token === "false" || token === "null") {
        cls = "tok-bool";
      }
      parts.push(
        <span key={`${lineIdx}-t-${match.index}`} className={cls}>
          {token}
        </span>
      );
      lastIndex = match.index + token.length;
    }

    if (lastIndex < line.length) {
      parts.push(
        <span key={`${lineIdx}-e-${lastIndex}`} className="tok-punct">
          {line.slice(lastIndex)}
        </span>
      );
    }

    return (
      <div key={lineIdx} className="flex gap-4">
        <span className="w-6 shrink-0 select-none text-right text-slate-600">{lineIdx + 1}</span>
        <span className="whitespace-pre">{parts}</span>
      </div>
    );
  });
}

export function LivePlayground() {
  const [mode, setMode] = useState<PlaygroundMode>("json");
  const [input, setInput] = useState(DEFAULT_INPUTS.json);
  const [indent, setIndent] = useState<2 | 4>(2);
  const [sortKeys, setSortKeys] = useState(false);
  const [compact, setCompact] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pulse, setPulse] = useState(false);

  const switchMode = (next: PlaygroundMode) => {
    setMode(next);
    setInput(DEFAULT_INPUTS[next]);
    setCompact(false);
    setCopied(false);
    triggerPulse();
  };

  const triggerPulse = () => {
    setPulse(true);
    window.setTimeout(() => setPulse(false), 450);
  };

  const result = useMemo<{ output: string; error: string | null }>(() => {
    if (!input.trim()) {
      return { output: "", error: null };
    }
    if (mode === "json") {
      try {
        let parsed = JSON.parse(input);
        if (sortKeys) {
          parsed = sortObjectKeysDeep(parsed);
        }
        return {
          output: compact ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent),
          error: null,
        };
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Invalid JSON";
        const loc = extractJsonErrorLocation(input, msg);
        return {
          output: "",
          error: `Line ${loc.line}, Col ${loc.column}: ${loc.message}`,
        };
      }
    }
    if (mode === "base64") {
      try {
        return { output: encodeBase64Utf8(input, false), error: null };
      } catch {
        return { output: "", error: "Unable to encode input string." };
      }
    }
    return { output: minifyCssCode(input), error: null };
  }, [input, mode, indent, sortKeys, compact]);

  const inputBytes = useMemo(() => new TextEncoder().encode(input).length, [input]);
  const outputBytes = useMemo(() => new TextEncoder().encode(result.output).length, [result.output]);

  const handleCopy = async () => {
    if (!result.output) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleReset = () => {
    setInput(DEFAULT_INPUTS[mode]);
    setSortKeys(false);
    setCompact(false);
    setIndent(2);
    triggerPulse();
  };

  const fullToolHref =
    mode === "json"
      ? "/tools/json-formatter"
      : mode === "base64"
      ? "/tools/base64-encoder-decoder"
      : "/tools/css-minifier";

  return (
    <section id="live-playground" aria-labelledby="playground-heading" className="scroll-mt-24">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
            Live Interactive Playground
          </span>
          <h2
            id="playground-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            See the Magic. Not Just the Tools.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Edit the raw input on the left and watch real browser-side transformation happen on the
            right — powered by the exact same engine behind our full utilities.
          </p>
        </div>

        {/* Mode Selector */}
        <div
          role="tablist"
          aria-label="Playground transformation mode"
          className="inline-flex self-start rounded-xl border border-border bg-secondary/70 p-1"
        >
          {(
            [
              { id: "json", label: "JSON Format", icon: Braces },
              { id: "base64", label: "Base64 UTF-8", icon: Binary },
              { id: "css", label: "CSS Minify", icon: FileCode2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchMode(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all",
                  active
                    ? "bg-card text-foreground shadow-sm ring-1 ring-border"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Split Playground Container */}
      <div className="dtq-border-beam overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
        {/* Control Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/60 px-4 py-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            {mode === "json" && (
              <>
                <div className="inline-flex rounded-lg border border-border bg-card p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setCompact(false);
                      setIndent(2);
                      triggerPulse();
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-medium transition-colors",
                      !compact && indent === 2
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    2 Spaces
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCompact(false);
                      setIndent(4);
                      triggerPulse();
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-medium transition-colors",
                      !compact && indent === 4
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    4 Spaces
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCompact(true);
                      triggerPulse();
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-medium transition-colors",
                      compact
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Minify
                  </button>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground">
                  <input
                    type="checkbox"
                    checked={sortKeys}
                    onChange={(e) => {
                      setSortKeys(e.target.checked);
                      triggerPulse();
                    }}
                    className="h-3.5 w-3.5 rounded border-border text-primary"
                  />
                  Sort keys
                </label>
              </>
            )}

            {mode !== "json" && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Live real-time transformation enabled
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!result.output}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all",
                result.output
                  ? "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted"
                  : "cursor-not-allowed border-border/50 bg-muted/40 text-muted-foreground"
              )}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Output
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>

            <Link
              href={fullToolHref}
              className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Full Tool
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Split Editor + Live Output */}
        <div className="grid grid-cols-1 divide-y divide-border lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {/* Input */}
          <div className="flex flex-col p-4 sm:p-5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <label htmlFor="playground-input" className="font-mono font-semibold text-foreground">
                RAW INPUT
              </label>
              <span className="font-mono text-[11px] text-muted-foreground">{inputBytes} B</span>
            </div>
            <textarea
              id="playground-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={10}
              spellCheck={false}
              placeholder="Type or paste code here..."
              className="min-h-[240px] w-full flex-1 resize-y rounded-xl border border-border bg-background p-3.5 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          {/* Transformed Output */}
          <div className="relative flex flex-col bg-[#070b16] p-4 text-slate-100 sm:p-5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-mono font-semibold text-slate-200">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    result.error ? "bg-rose-500" : "bg-emerald-400"
                  )}
                />
                TRANSFORMED OUTPUT
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {outputBytes} B
                {mode === "css" && inputBytes > 0 && outputBytes > 0
                  ? ` · saved ${Math.max(0, Math.round(((inputBytes - outputBytes) / inputBytes) * 100))}%`
                  : ""}
              </span>
            </div>

            <div
              className={cn(
                "min-h-[240px] flex-1 overflow-auto rounded-xl border bg-slate-950/90 p-3.5 font-mono text-xs leading-relaxed transition-all duration-300",
                pulse
                  ? "border-cyan-400/70 shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]"
                  : "border-slate-800/90"
              )}
            >
              {result.error ? (
                <div role="alert" className="flex items-start gap-2 text-rose-400">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{result.error}</span>
                </div>
              ) : !result.output ? (
                <p className="text-slate-500">Enter input on the left to see live output...</p>
              ) : mode === "json" ? (
                <div className="space-y-0.5">{renderHighlightedJson(result.output)}</div>
              ) : (
                <code className="break-all text-cyan-300">{result.output}</code>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
