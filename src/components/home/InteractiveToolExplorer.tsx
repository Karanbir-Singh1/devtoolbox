"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Braces,
  Calculator,
  Code2,
  Cpu,
  FileCode2,
  FileText,
  Layers,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { ToolIcon } from "@/components/icons/ToolIcon";
import { RecentlyUsedTools } from "@/components/tools/RecentlyUsedTools";
import { cn } from "@/lib/utils";

type ExplorerCategoryId =
  | "all"
  | "json"
  | "html"
  | "css"
  | "security"
  | "text"
  | "developer-utils"
  | "data-conversion";

interface ExplorerCategoryMeta {
  id: ExplorerCategoryId;
  label: string;
  tagline: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  icon: React.ComponentType<{ className?: string }>;
  slugs: string[];
}

const EXPLORER_CATEGORIES: ExplorerCategoryMeta[] = [
  {
    id: "all",
    label: "All Tools",
    tagline: "Complete suite of 33 instant browser-based developer, security, text, and data utilities.",
    accentText: "text-blue-500 dark:text-blue-400",
    accentBg: "bg-blue-500/15",
    accentBorder: "border-blue-500/30",
    icon: Layers,
    slugs: [],
  },
  {
    id: "json",
    label: "JSON & Data",
    tagline: "RFC 8259 formatting, JSON validation, JSON Schema checking, JSON-to-CSV, and CSV-to-JSON conversion.",
    accentText: "text-sky-500 dark:text-sky-400",
    accentBg: "bg-sky-500/15",
    accentBorder: "border-sky-500/30",
    icon: Braces,
    slugs: [
      "json-formatter",
      "json-validator",
      "json-to-csv",
      "csv-to-json",
      "json-schema-validator",
    ],
  },
  {
    id: "html",
    label: "HTML & XML",
    tagline: "HTML & XML pretty-printing, entity encoding/decoding, and sanitized Markdown previews.",
    accentText: "text-orange-500 dark:text-orange-400",
    accentBg: "bg-orange-500/15",
    accentBorder: "border-orange-500/30",
    icon: Code2,
    slugs: [
      "html-formatter",
      "xml-formatter",
      "markdown-previewer",
      "html-entity-encoder-decoder",
    ],
  },
  {
    id: "css",
    label: "CSS, JS & Regex",
    tagline: "CSS minification & beautification, JS compression, and live regex matching with capture groups.",
    accentText: "text-cyan-500 dark:text-cyan-400",
    accentBg: "bg-cyan-500/15",
    accentBorder: "border-cyan-500/30",
    icon: FileCode2,
    slugs: ["css-minifier", "javascript-minifier", "regex-tester"],
  },
  {
    id: "security",
    label: "Security & Encoding",
    tagline: "Web Crypto SHA hashes, Base64 text & image Data URLs, URL percent-encoding, and strong passwords.",
    accentText: "text-amber-500 dark:text-amber-400",
    accentBg: "bg-amber-500/15",
    accentBorder: "border-amber-500/30",
    icon: Cpu,
    slugs: [
      "base64-encoder-decoder",
      "base64-image-converter",
      "sha-hash-generator",
      "url-encoder-decoder",
      "password-generator",
    ],
  },
  {
    id: "developer-utils",
    label: "Developer Utilities",
    tagline: "UUID v4 bulk batches, Unix timestamps, cron expression builders, and PNG/SVG QR generation.",
    accentText: "text-emerald-500 dark:text-emerald-400",
    accentBg: "bg-emerald-500/15",
    accentBorder: "border-emerald-500/30",
    icon: Terminal,
    slugs: [
      "uuid-generator",
      "unix-timestamp-converter",
      "cron-expression-generator",
      "qr-code-generator",
    ],
  },
  {
    id: "text",
    label: "Text & Diff",
    tagline: "Line-by-line text diffs, word/character metrics, case conversion, SEO slugs, deduplication, and sorting.",
    accentText: "text-violet-500 dark:text-violet-400",
    accentBg: "bg-violet-500/15",
    accentBorder: "border-violet-500/30",
    icon: FileText,
    slugs: [
      "text-diff-checker",
      "word-counter",
      "character-counter",
      "case-converter",
      "text-to-slug",
      "lorem-ipsum-generator",
      "duplicate-line-remover",
      "text-sorter",
    ],
  },
  {
    id: "data-conversion",
    label: "Calculators & Units",
    tagline: "Precision unit conversions, percentage formulas, chronological age, and business day spans.",
    accentText: "text-indigo-500 dark:text-indigo-400",
    accentBg: "bg-indigo-500/15",
    accentBorder: "border-indigo-500/30",
    icon: Calculator,
    slugs: [
      "unit-converter",
      "percentage-calculator",
      "age-calculator",
      "date-difference-calculator",
    ],
  },
];

const TOOL_PREVIEW_OUTPUTS: Record<string, string> = {
  "json-formatter": '{\n  "name": "DevTool.quest",\n  "version": 2,\n  "ready": true\n}',
  "json-validator": "✓ Valid RFC 8259 JSON · 4 keys · depth 2 · 118 bytes",
  "json-to-csv": "id,name,role\n1,Ada Lovelace,Architect\n2,Grace Hopper,Compiler",
  "csv-to-json": '[\n  { "id": "1", "name": "Ada", "active": "true" }\n]',
  "json-schema-validator": "✓ Document passes all 6 schema constraints (type, required, pattern)",
  "base64-encoder-decoder": "RGV2VG9vbEJveCBzdXBwb3J0cyBVVEYtOCEg8J+agA==",
  "base64-image-converter": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA... (1.4 KB)",
  "sha-hash-generator": "SHA-256: 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  "url-encoder-decoder": "https://example.com/search?q=json%20formatter%20%26%20tools",
  "html-formatter": '<section class="card">\n  <h2>DevToolBox</h2>\n  <p>Clean markup.</p>\n</section>',
  "xml-formatter": '<?xml version="1.0"?>\n<service name="devtoolbox">\n  <status>ok</status>\n</service>',
  "html-entity-encoder-decoder": "&lt;script&gt;alert(&quot;safe&quot;)&lt;/script&gt;",
  "css-minifier": ".card{background-color:#fff;border:1px solid #e2e8f0;padding:16px 24px}",
  "javascript-minifier": "function calculateTotal(price,taxRate){return price<0?0:Number((price*(1+taxRate)).toFixed(2))}",
  "regex-tester": "3 matches · Group $1='devtool' · Flags: gi",
  "uuid-generator": "f47ac10b-58cc-4372-a567-0e02b2c3d479\n9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "unix-timestamp-converter": "1735689600 → 2025-01-01T00:00:00.000Z (UTC)",
  "cron-expression-generator": "*/15 * * * 1-5 · Every 15 minutes, Monday–Friday",
  "text-diff-checker": "+ 3 lines added · - 1 line removed · 14 unchanged",
  "word-counter": "26 words · 178 chars · 2 sentences · ~1 min read",
  "character-counter": "124 / 160 SEO Meta Description · 124 UTF-8 bytes",
  "case-converter": "convertApiResponseKeysAndPageTitlesCleanly",
  "text-to-slug": "10-essential-developer-tools-tips-for-fast-web-apps-2026",
  "lorem-ipsum-generator": "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
  "markdown-previewer": "<h1>DevToolBox README</h1><p>Write <strong>clean</strong> docs.</p>",
  "duplicate-line-remover": "react · nextjs · typescript · prisma · tailwind (3 removed)",
  "text-sorter": "3 · 20 · 100 · apple · Banana · cherry · Zebra",
  "qr-code-generator": "Crisp PNG & scalable vector SVG · Error Correction M (15%)",
  "password-generator": "k9#Vm2!qP8xL$4wZ · 104 bits entropy (Web Crypto)",
  "percentage-calculator": "(20 ÷ 100) × 250 = 50 · +25% increase",
  "age-calculator": "28y 6m 25d · 10,434 days lived · Thursday",
  "date-difference-calculator": "11m 30d · 364 total days · 261 business days",
  "unit-converter": "100 km = 62.137119 mi · 1 GiB = 1,024 MiB",
};

function getCategoryMetaForTool(slug: string): ExplorerCategoryMeta {
  return (
    EXPLORER_CATEGORIES.find((c) => c.id !== "all" && c.slugs.includes(slug)) ||
    EXPLORER_CATEGORIES[0]
  );
}

export function InteractiveToolExplorer({ tools }: { tools: ToolDefinition[] }) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<ExplorerCategoryId>("all");
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>(tools[0]?.slug || "json-formatter");
  const [focusedIdx, setFocusedIdx] = useState<number>(-1);

  const activeCategoryMeta =
    EXPLORER_CATEGORIES.find((c) => c.id === activeCategory) || EXPLORER_CATEGORIES[0];

  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase().replace(/\s+/g, " ");
    return tools.filter((tool) => {
      if (activeCategory !== "all") {
        if (!activeCategoryMeta.slugs.includes(tool.slug)) return false;
      }
      if (!normalizedQuery) return true;
      const catMeta = getCategoryMetaForTool(tool.slug);
      const searchable = [
        tool.name,
        tool.shortDescription,
        tool.categoryLabel,
        catMeta.label,
        tool.slug.replace(/-/g, " "),
        ...tool.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return normalizedQuery.split(" ").every((term) => searchable.includes(term));
    });
  }, [tools, activeCategory, activeCategoryMeta, query]);

  const activeTool = useMemo(() => {
    return (
      filteredTools.find((t) => t.slug === selectedSlug) ||
      filteredTools[0] ||
      tools[0]
    );
  }, [filteredTools, selectedSlug, tools]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setQuery("");
      setFocusedIdx(-1);
    } else if (e.key === "ArrowDown" && filteredTools.length > 0) {
      e.preventDefault();
      const next = (focusedIdx + 1) % filteredTools.length;
      setFocusedIdx(next);
      setSelectedSlug(filteredTools[next].slug);
    } else if (e.key === "ArrowUp" && filteredTools.length > 0) {
      e.preventDefault();
      const next = (focusedIdx - 1 + filteredTools.length) % filteredTools.length;
      setFocusedIdx(next);
      setSelectedSlug(filteredTools[next].slug);
    } else if (e.key === "Enter" && filteredTools.length > 0) {
      e.preventDefault();
      const target = focusedIdx >= 0 ? filteredTools[focusedIdx] : filteredTools[0];
      if (target) router.push(`/tools/${target.slug}`);
    }
  };

  const activeToolCatMeta = activeTool ? getCategoryMetaForTool(activeTool.slug) : EXPLORER_CATEGORIES[0];

  return (
    <section id="tool-explorer" aria-labelledby="explorer-heading" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Signature Interactive Tool Explorer
          </span>
          <h2
            id="explorer-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Find the Exact Utility in Seconds.
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Filter across 7 focused developer domains, preview sample output inline, or navigate
            with keyboard arrows and Enter.
          </p>
        </div>

        {/* Instant Search Input */}
        <div className="relative w-full lg:max-w-md">
          <label htmlFor="explorer-search" className="sr-only">
            Search all tools
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
            aria-hidden="true"
          />
          <input
            id="explorer-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setFocusedIdx(-1);
            }}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search JSON, Password, Base64, QR, CSS, Word Counter..."
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground shadow-sm transition-colors focus:border-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFocusedIdx(-1);
              }}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Recently Used Tools Strip */}
      <RecentlyUsedTools />

      {/* Category Ribbon */}
      <div
        role="tablist"
        aria-label="Tool explorer categories"
        className="flex flex-wrap gap-2"
      >
        {EXPLORER_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = activeCategory === cat.id;
          const count = cat.id === "all" ? tools.length : cat.slugs.length;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(cat.id);
                setFocusedIdx(-1);
              }}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200",
                active
                  ? `${cat.accentBorder} ${cat.accentBg} text-foreground shadow-sm`
                  : "border-border bg-card/80 text-muted-foreground hover:border-primary/30 hover:text-foreground"
              )}
            >
              <Icon className={cn("h-3.5 w-3.5", active ? cat.accentText : "opacity-75")} aria-hidden="true" />
              <span>{cat.label}</span>
              <span className="rounded-md bg-background/80 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category Contextual Header Bar */}
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs",
          activeCategoryMeta.accentBorder,
          activeCategoryMeta.accentBg
        )}
      >
        <p className="text-foreground font-medium">{activeCategoryMeta.tagline}</p>
        <p aria-live="polite" className="font-mono text-[11px] text-muted-foreground">
          {filteredTools.length} {filteredTools.length === 1 ? "utility" : "utilities"}
          {query.trim() ? ` for "${query.trim()}"` : ""}
        </p>
      </div>

      {/* Interactive Split Discovery Stage */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <p className="font-display text-lg font-bold text-foreground">No tools found</p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            No utilities matched &quot;{query.trim()}&quot; in {activeCategoryMeta.label}. Try
            another keyword or reset filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
              setFocusedIdx(-1);
            }}
            className="mt-4 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Reset Explorer Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Tool Matrix */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7 xl:col-span-8">
            {filteredTools.map((tool, index) => {
              const meta = getCategoryMetaForTool(tool.slug);
              const isSelected = activeTool?.slug === tool.slug;
              const isKbFocused = focusedIdx === index;
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  onMouseEnter={() => setSelectedSlug(tool.slug)}
                  onFocus={() => setSelectedSlug(tool.slug)}
                  className={cn(
                    "group relative flex flex-col justify-between rounded-xl border bg-card p-4 transition-all duration-200",
                    isSelected || isKbFocused
                      ? `${meta.accentBorder} shadow-card-hover ring-1 ring-primary/20`
                      : "border-border hover:border-primary/40 hover:-translate-y-0.5"
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-105",
                          meta.accentBorder,
                          meta.accentBg,
                          meta.accentText
                        )}
                      >
                        <ToolIcon name={tool.iconName} className="h-4 w-4" />
                      </span>
                      <div className="flex items-center gap-1.5">
                        {tool.popular && (
                          <span className="rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                            Popular
                          </span>
                        )}
                        {tool.recentlyAdded && (
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
                            New
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-sm font-bold text-foreground transition-colors group-hover:text-primary sm:text-base">
                      {tool.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-border/60 pt-2.5 text-[11px]">
                    <span className={cn("font-mono font-medium", meta.accentText)}>
                      {meta.label}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-foreground/80 transition-all group-hover:translate-x-0.5 group-hover:text-primary">
                      Launch
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Interactive Live Preview Inspector Panel */}
          {activeTool && (
            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="sticky top-24 overflow-hidden rounded-2xl border border-[#27272f] bg-[#0a0a0c] text-[#f5f5f7] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#27272f] bg-[#111114] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-lg border",
                        activeToolCatMeta.accentBorder,
                        activeToolCatMeta.accentBg,
                        activeToolCatMeta.accentText
                      )}
                    >
                      <ToolIcon name={activeTool.iconName} className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#f5f5f7]">
                      /{activeTool.slug}
                    </span>
                  </div>
                  <span className="rounded-full border border-[#27272f] bg-[#141419] px-2 py-0.5 font-mono text-[10px] font-medium text-[#c0c7d1]">
                    Local
                  </span>
                </div>

                <div className="space-y-4 p-5">
                  <div>
                    <p className={cn("font-mono text-[11px] font-semibold", activeToolCatMeta.accentText)}>
                      {activeToolCatMeta.label}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#f5f5f7]">
                      {activeTool.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                      {activeTool.description}
                    </p>
                  </div>

                  {/* Mini Sample Preview */}
                  <div className="space-y-2 rounded-xl border border-[#27272f] bg-[#050505] p-3.5 font-mono text-[11px]">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#71717a]">
                        Example Input
                      </span>
                      <p className="mt-1 line-clamp-2 break-all text-[#f5f5f7]/90">
                        {activeTool.exampleInput}
                      </p>
                    </div>
                    <div className="border-t border-[#27272f] pt-2">
                      <span className="text-[10px] uppercase tracking-wider text-[#c0c7d1]">
                        Instant Output
                      </span>
                      <pre className="mt-1 whitespace-pre-wrap break-all text-emerald-300">
                        {TOOL_PREVIEW_OUTPUTS[activeTool.slug] || "Instant client-side result"}
                      </pre>
                    </div>
                  </div>

                  {/* Keywords */}
                  <div className="flex flex-wrap gap-1.5">
                    {activeTool.keywords.slice(0, 5).map((kw) => (
                      <span
                        key={kw}
                        className="rounded-md border border-[#27272f] bg-[#141419] px-2 py-0.5 font-mono text-[10px] text-[#a1a1aa]"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/tools/${activeTool.slug}`}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366f1] px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition-all duration-200 hover:bg-[#5558e6]"
                  >
                    <span>Open {activeTool.name}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          )}
        </div>
      )}
    </section>
  );
}
