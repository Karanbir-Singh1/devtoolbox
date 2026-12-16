"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Binary,
  Braces,
  CheckCircle2,
  FileCode2,
  Lock,
  Search,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { TOOLS } from "@/data/tools";
import { ToolIcon } from "@/components/icons/ToolIcon";
import { cn } from "@/lib/utils";

type HeroTab = "json" | "base64" | "css";

const TOOL_COUNT = TOOLS.length;

const RAW_JSON = `{"platform":"DevTool.quest","tools":${TOOL_COUNT},"privacy":"100% browser","latencyMs":0,"ready":true}`;

const FORMATTED_JSON_LINES: Array<Array<{ text: string; cls: string }>> = [
  [{ text: "{", cls: "tok-punct" }],
  [
    { text: '  "platform"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: '"DevTool.quest"', cls: "tok-string" },
    { text: ",", cls: "tok-punct" },
  ],
  [
    { text: '  "tools"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: String(TOOL_COUNT), cls: "tok-number" },
    { text: ",", cls: "tok-punct" },
  ],
  [
    { text: '  "privacy"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: '"100% browser"', cls: "tok-string" },
    { text: ",", cls: "tok-punct" },
  ],
  [
    { text: '  "latencyMs"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: "0", cls: "tok-number" },
    { text: ",", cls: "tok-punct" },
  ],
  [
    { text: '  "ready"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: "true", cls: "tok-bool" },
  ],
  [{ text: "}", cls: "tok-punct" }],
];

const QUICK_SEARCH_TERMS = ["JSON", "Regex", "SHA-256", "Timestamp", "CSV", "Diff", "Base64"];

export function HeroUniverse() {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<HeroTab>("json");
  const [formatted, setFormatted] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || activeTab !== "json") return;
    const id = window.setInterval(() => {
      setFormatted((prev) => !prev);
    }, 3600);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, activeTab]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/\s+/g, " ");
    if (!q) return [];
    const tokens = q.split(" ");
    return TOOLS.filter((tool) => {
      const haystack = [
        tool.name,
        tool.shortDescription,
        tool.categoryLabel,
        tool.category,
        ...tool.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((tok) => haystack.includes(tok));
    }).slice(0, 10);
  }, [searchQuery]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setSearchOpen(false);
      setActiveIdx(-1);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!searchOpen) setSearchOpen(true);
      if (searchResults.length > 0) {
        setActiveIdx((prev) => (prev + 1) % searchResults.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (searchResults.length > 0) {
        setActiveIdx((prev) => (prev - 1 + searchResults.length) % searchResults.length);
      }
      return;
    }
    if (e.key === "Enter" && searchResults.length > 0) {
      e.preventDefault();
      const target = searchResults[activeIdx >= 0 ? activeIdx : 0];
      if (target) {
        setSearchOpen(false);
        router.push(`/tools/${target.slug}`);
      }
    }
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * 6 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={resetTilt}
      className="relative overflow-hidden border-b border-border bg-background hero-mesh"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dev-grid opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[300px] w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/15 via-violet-500/15 to-cyan-400/15 blur-3xl transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(calc(-50% + ${tilt.x * 2}px), ${tilt.y * 1.5}px, 0)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pt-20">
        {/* Top Centered Copy & Prominent Search */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary shadow-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>DevToolBox · {TOOL_COUNT} Free Browser-Based Developer Utilities</span>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Free Online Developer Tools to{" "}
            <span className="text-gradient-universe">Simplify Your Workflow</span>
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            DevToolBox provides practical, fast, and easy-to-use online utilities for developers,
            programmers, students, and technology professionals. Format JSON, encode data, generate
            hashes, test regular expressions, convert formats, and simplify everyday development tasks
            — all in one place.
          </p>

          {/* Prominent Hero Search Bar */}
          <div ref={searchWrapperRef} className="relative mx-auto mt-8 max-w-2xl text-left">
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-4 h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                  setActiveIdx(-1);
                }}
                onFocus={() => {
                  if (searchQuery.trim()) setSearchOpen(true);
                }}
                onKeyDown={handleSearchKeyDown}
                role="combobox"
                aria-expanded={searchOpen && searchQuery.trim().length > 0}
                aria-controls="hero-tool-search-listbox"
                aria-label="Search developer tools by name, category, or keyword"
                placeholder="Search tools (e.g. JSON to CSV, Regex Tester, SHA-256, Timestamp, Diff)..."
                className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-20 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchOpen(false);
                    setActiveIdx(-1);
                  }}
                  aria-label="Clear search query"
                  className="absolute right-3 inline-flex items-center gap-1 rounded-md border border-border bg-secondary px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear
                </button>
              ) : (
                <span className="pointer-events-none absolute right-3 hidden rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline-block">
                  ⌘K
                </span>
              )}
            </div>

            {/* Instant Search Dropdown */}
            {searchOpen && searchQuery.trim().length > 0 && (
              <div
                id="hero-tool-search-listbox"
                role="listbox"
                className="absolute left-0 right-0 top-14 z-40 max-h-80 overflow-y-auto rounded-xl border border-border bg-card p-1.5 shadow-xl"
              >
                {searchResults.length > 0 ? (
                  searchResults.map((tool, index) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      role="option"
                      aria-selected={index === activeIdx}
                      onClick={() => setSearchOpen(false)}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors",
                        index === activeIdx
                          ? "bg-primary/10 text-foreground"
                          : "hover:bg-muted/70"
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                          <ToolIcon name={tool.iconName} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-foreground">
                            {tool.name}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {tool.shortDescription}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {tool.categoryLabel}
                      </span>
                    </Link>
                  ))
                ) : (
                  <div className="px-4 py-5 text-center text-sm text-muted-foreground">
                    No matching tools found for &ldquo;{searchQuery.trim()}&rdquo;.{" "}
                    <Link
                      href="/tools"
                      onClick={() => setSearchOpen(false)}
                      className="font-medium text-primary underline underline-offset-4"
                    >
                      Browse all {TOOL_COUNT} tools
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Quick filter chips */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs">
              <span className="text-muted-foreground">Try:</span>
              {QUICK_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSearchQuery(term);
                    setSearchOpen(true);
                    setActiveIdx(-1);
                  }}
                  className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="#tool-explorer"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110"
            >
              <span>Explore All {TOOL_COUNT} Tools</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#live-playground"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/90 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted/80"
            >
              <span>Try Live Playground</span>
            </Link>
          </div>

          {/* Precision trust telemetry */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              Runs locally in your browser tab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
              No sign-up or installation required
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
              Global Search <kbd className="rounded border border-border bg-card px-1.5 py-0.5">⌘K</kbd>
            </span>
          </div>
        </div>

        {/* Central Interactive Developer Workspace */}
        <div className="relative mx-auto mt-12 max-w-5xl">
          <div
            className="dtq-border-beam relative rounded-2xl border border-border bg-[#070b16] text-slate-100 shadow-2xl transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1200px) rotateX(${-tilt.y * 0.3}deg) rotateY(${tilt.x * 0.3}deg)`,
            }}
          >
            {/* IDE Window Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-950/70 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-400">
                  devtool.quest — workspace
                </span>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-0.5 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("json");
                    setFormatted(true);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors",
                    activeTab === "json"
                      ? "bg-blue-500/20 text-blue-300"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  <Braces className="h-3 w-3" aria-hidden="true" />
                  payload.json
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("base64")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors",
                    activeTab === "base64"
                      ? "bg-violet-500/20 text-violet-300"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  <Binary className="h-3 w-3" aria-hidden="true" />
                  auth.base64
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("css")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors",
                    activeTab === "css"
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  <FileCode2 className="h-3 w-3" aria-hidden="true" />
                  bundle.css
                </button>
              </div>
            </div>

            {/* Split Workspace Body */}
            <div className="grid grid-cols-1 divide-y divide-slate-800/80 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Code Editor Pane */}
              <div className="p-5 sm:p-6 lg:col-span-7">
                <div className="mb-3 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">
                    {activeTab === "json"
                      ? formatted
                        ? "MODE: PRETTY-PRINT (2 SPACES)"
                        : "MODE: RAW MINIFIED INPUT"
                      : activeTab === "base64"
                      ? "MODE: UTF-8 BASE64 ENCODE"
                      : "MODE: CSS MINIFIER & BEAUTIFIER"}
                  </span>
                  {activeTab === "json" && (
                    <button
                      type="button"
                      onClick={() => setFormatted((prev) => !prev)}
                      className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold text-blue-300 transition-colors hover:bg-blue-500/20"
                    >
                      {formatted ? "View Raw" : "Format Now"}
                    </button>
                  )}
                </div>

                {activeTab === "json" ? (
                  <div className="min-h-[188px] rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
                    {formatted ? (
                      <div className="space-y-0.5">
                        {FORMATTED_JSON_LINES.map((tokens, idx) => (
                          <div key={idx} className="flex gap-4">
                            <span className="w-4 select-none text-right text-slate-600">
                              {idx + 1}
                            </span>
                            <span className="whitespace-pre">
                              {tokens.map((tok, tIdx) => (
                                <span key={tIdx} className={tok.cls}>
                                  {tok.text}
                                </span>
                              ))}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex gap-4">
                        <span className="w-4 select-none text-right text-slate-600">1</span>
                        <code className="break-all text-slate-300">{RAW_JSON}</code>
                      </div>
                    )}
                  </div>
                ) : activeTab === "base64" ? (
                  <div className="min-h-[188px] space-y-3 rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-500">
                        UTF-8 Input
                      </span>
                      <p className="mt-1 text-emerald-300">
                        DevTool.quest — fast local utilities 🚀
                      </p>
                    </div>
                    <div className="border-t border-slate-800/80 pt-3">
                      <span className="text-[10px] uppercase tracking-wider text-slate-500">
                        Base64 Output
                      </span>
                      <p className="mt-1 break-all text-violet-300">
                        RGV2VG9vbC5xdWVzdCDigJQgZmFzdCBsb2NhbCB1dGlsaXRpZXMg8J+agA==
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="min-h-[188px] space-y-3 rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
                    <p className="tok-comment">{"/* Minified output (148B → 92B) */"}</p>
                    <p className="break-all text-cyan-300">
                      .hero&#123;display:grid;gap:1.5rem;padding:2rem;border:1px solid
                      #1b2640;border-radius:1rem&#125;
                    </p>
                  </div>
                )}
              </div>

              {/* Terminal & Diagnostics Pane */}
              <div className="flex flex-col justify-between bg-slate-950/40 p-5 sm:p-6 lg:col-span-5">
                <div>
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>EXECUTION TELEMETRY</span>
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs">
                    <p className="text-slate-300">
                      <span className="text-cyan-400">$</span>{" "}
                      {activeTab === "json"
                        ? "devtool json --format --validate"
                        : activeTab === "base64"
                        ? "devtool base64 --encode --utf8"
                        : "devtool css --minify --beautify"}
                    </p>
                    <p className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {activeTab === "json"
                        ? "RFC 8259 Valid · 5 keys · depth 1"
                        : activeTab === "base64"
                        ? "Encoded safely · 56 chars · UTF-8"
                        : "Compressed 38% · comments stripped"}
                    </p>
                    <p className="text-slate-400">
                      runtime: <span className="text-blue-300">browser-local</span> · network:{" "}
                      <span className="text-emerald-400">0 req</span>
                      <span className="animate-dtq-cursor ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-cyan-400" />
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 pt-2">
                  <span className="text-[11px] text-slate-400">Ready to run on your data?</span>
                  <Link
                    href={
                      activeTab === "json"
                        ? "/tools/json-formatter"
                        : activeTab === "base64"
                        ? "/tools/base64-encoder-decoder"
                        : "/tools/css-minifier"
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1.5 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-500/25"
                  >
                    Open Tool
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
