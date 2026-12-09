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
      <div className="flex flex-col gap-3 rounded-xl border border-dashed border-border bg-secondary/40 px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Enable <strong className="text-foreground">Tool History &amp; Preferences</strong> in
            cookie settings to keep recently used tools handy locally.
          </span>
        </div>
        <button
          type="button"
          onClick={openSettings}
          className="shrink-0 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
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
    <div
      aria-labelledby="recent-tools-heading"
      className="rounded-2xl border border-border bg-card p-4 shadow-card"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
          <h3 id="recent-tools-heading" className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            Recently Used
          </h3>
        </div>
        <button
          type="button"
          onClick={clearRecent}
          className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {recentTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs font-medium text-foreground transition-all hover:border-primary/40 hover:bg-primary/10"
          >
            <ToolIcon name={tool.iconName} className="h-3.5 w-3.5 text-primary" />
            <span>{tool.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
