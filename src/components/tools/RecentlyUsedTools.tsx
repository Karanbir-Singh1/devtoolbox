"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, Trash2 } from "lucide-react";
import { getToolBySlug } from "@/data/tools";
import { useConsent } from "@/components/consent/ConsentManager";
import type { ToolDefinition } from "@/types/tool";
import { ToolIcon } from "@/components/icons/ToolIcon";

const RECENT_TOOLS_KEY = "devtoolbox_recent_tools";
const MAX_RECENT = 6;

export function useRecordRecentTool(slug: string) {
  const { consent } = useConsent();

  useEffect(() => {
    if (!consent?.preferences || !slug) return;
    try {
      const raw = window.localStorage.getItem(RECENT_TOOLS_KEY);
      const parsed: string[] = raw ? JSON.parse(raw) : [];
      const next = [slug, ...parsed.filter((s) => s !== slug)].slice(0, MAX_RECENT);
      window.localStorage.setItem(RECENT_TOOLS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, [consent?.preferences, slug]);
}

export function RecentlyUsedTools() {
  const { consent, openSettings } = useConsent();
  const [recentTools, setRecentTools] = useState<ToolDefinition[]>([]);

  useEffect(() => {
    if (!consent?.preferences) {
      setRecentTools([]);
      return;
    }
    try {
      const raw = window.localStorage.getItem(RECENT_TOOLS_KEY);
      const slugs: string[] = raw ? JSON.parse(raw) : [];
      const resolved = slugs
        .map((s) => getToolBySlug(s))
        .filter((t): t is ToolDefinition => Boolean(t));
      setRecentTools(resolved);
    } catch {
      setRecentTools([]);
    }
  }, [consent?.preferences]);

  const clearRecent = () => {
    try {
      window.localStorage.removeItem(RECENT_TOOLS_KEY);
    } catch {
      // Ignore
    }
    setRecentTools([]);
  };

  if (!consent?.preferences) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-secondary/40 p-4 text-sm text-muted-foreground flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          <span>
            Enable <strong>Tool History &amp; Preferences</strong> in cookie settings to see your
            recently used tools locally.
          </span>
        </div>
        <button
          type="button"
          onClick={openSettings}
          className="shrink-0 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
        >
          Manage Preferences
        </button>
      </div>
    );
  }

  if (recentTools.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="recent-tools-heading" className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
          <h2 id="recent-tools-heading" className="text-base font-semibold text-foreground">
            Recently Used Tools
          </h2>
        </div>
        <button
          type="button"
          onClick={clearRecent}
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Clear history
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {recentTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="flex items-center gap-3 rounded-lg border border-border bg-secondary/40 p-3 hover:border-primary/40 hover:bg-accent/40 transition-colors"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <ToolIcon name={tool.iconName} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{tool.name}</p>
              <p className="truncate text-xs text-muted-foreground">{tool.categoryLabel}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
