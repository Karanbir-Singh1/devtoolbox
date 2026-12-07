import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { ToolIcon } from "@/components/icons/ToolIcon";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:shadow-card-hover"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <ToolIcon name={tool.iconName} className="h-5 w-5" />
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {tool.popular && (
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                Popular
              </span>
            )}
            {tool.recentlyAdded && (
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                New
              </span>
            )}
          </div>
        </div>
        <h3 className="mt-4 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs font-medium text-muted-foreground">
        <span>{tool.categoryLabel}</span>
        <span className="inline-flex items-center gap-1 text-primary group-hover:translate-x-0.5 transition-transform">
          Open tool <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
