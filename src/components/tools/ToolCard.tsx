import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { ToolIcon } from "@/components/icons/ToolIcon";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-titanium/45 hover:shadow-card-hover"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-titanium/55 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-elevated text-titanium transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
            <ToolIcon name={tool.iconName} className="h-5 w-5" />
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {tool.popular && (
              <span className="rounded-full border border-border bg-elevated px-2.5 py-0.5 font-mono text-[10px] font-medium text-titanium">
                Popular
              </span>
            )}
            {tool.recentlyAdded && (
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-primary">
                New
              </span>
            )}
          </div>
        </div>
        <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
          {tool.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs font-medium text-muted-foreground">
        <span className="font-mono text-[11px]">{tool.categoryLabel}</span>
        <span className="inline-flex items-center gap-1 font-medium text-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-primary">
          Open tool <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
