"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { TOOLS } from "@/data/tools";
import { ToolIcon } from "@/components/icons/ToolIcon";

export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/tools?q=${encodeURIComponent(trimmed)}` : "/tools");
  };

  return (
    <div className="relative mx-auto max-w-2xl">
      <form onSubmit={handleSubmit} role="search" aria-label="Search DevToolBox tools">
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-4 h-5 w-5 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => window.setTimeout(() => setFocused(false), 180)}
            placeholder="Search 22+ tools: JSON formatter, Base64, QR code, word counter..."
            aria-label="Search tools"
            className="w-full rounded-xl border border-border bg-card py-3.5 pl-12 pr-28 text-sm sm:text-base text-foreground placeholder:text-muted-foreground shadow-card focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            className="absolute right-2 rounded-lg bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Search
          </button>
        </div>
      </form>

      {focused && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-border bg-card shadow-xl text-left">
          {matches.length === 0 ? (
            <div className="p-4 text-sm text-muted-foreground">
              No tools match &quot;{query.trim()}&quot;.{" "}
              <Link href="/tools" className="text-primary underline underline-offset-4">
                Browse all tools
              </Link>
            </div>
          ) : (
            <ul>
              {matches.map((tool) => (
                <li key={tool.slug} className="border-b border-border/60 last:border-none">
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                        <ToolIcon name={tool.iconName} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{tool.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {tool.shortDescription}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
