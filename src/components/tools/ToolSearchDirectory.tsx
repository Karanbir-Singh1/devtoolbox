"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { ToolCategory, ToolDefinition } from "@/types/tool";
import { ToolCard } from "@/components/tools/ToolCard";
import { RecentlyUsedTools } from "@/components/tools/RecentlyUsedTools";
import { cn } from "@/lib/utils";

interface ToolSearchDirectoryProps {
  tools: ToolDefinition[];
  initialQuery?: string;
  initialCategory?: ToolCategory | "all";
  showCategoryTabs?: boolean;
  showRecentTools?: boolean;
}

const FILTER_TABS: Array<{ id: ToolCategory | "all" | "popular" | "recent"; label: string }> = [
  { id: "all", label: "All Tools" },
  { id: "developer", label: "Developer Tools" },
  { id: "text", label: "Text Utilities" },
  { id: "productivity", label: "Productivity Tools" },
  { id: "popular", label: "Popular" },
  { id: "recent", label: "Recently Added" },
];

export function ToolSearchDirectory({
  tools,
  initialQuery = "",
  initialCategory = "all",
  showCategoryTabs = true,
  showRecentTools = true,
}: ToolSearchDirectoryProps) {
  const [query, setQuery] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState<
    ToolCategory | "all" | "popular" | "recent"
  >(initialCategory);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      if (activeFilter === "developer" || activeFilter === "text" || activeFilter === "productivity") {
        if (tool.category !== activeFilter) return false;
      } else if (activeFilter === "popular" && !tool.popular) {
        return false;
      } else if (activeFilter === "recent" && !tool.recentlyAdded) {
        return false;
      }

      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [tools, query, activeFilter]);

  return (
    <div className="space-y-8" id="tool-search">
      {showRecentTools && <RecentlyUsedTools />}

      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="directory-search-input" className="sr-only">
            Search tools by name, category, or keyword
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="directory-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools (e.g. JSON, Base64, QR code, word counter, password)..."
            className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground shadow-sm focus:border-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {showCategoryTabs && (
          <div
            role="tablist"
            aria-label="Filter tools by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors border",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p aria-live="polite">
          Showing <strong className="text-foreground">{filteredTools.length}</strong>{" "}
          {filteredTools.length === 1 ? "tool" : "tools"}
          {query.trim() ? ` matching "${query.trim()}"` : ""}
        </p>
      </div>

      {filteredTools.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
          <p className="text-base font-semibold text-foreground">No matching tools found</p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Try searching for another keyword such as &quot;JSON&quot;, &quot;Markdown&quot;,
            &quot;UUID&quot;, or reset your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveFilter("all");
            }}
            className="mt-4 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Reset Search &amp; Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
