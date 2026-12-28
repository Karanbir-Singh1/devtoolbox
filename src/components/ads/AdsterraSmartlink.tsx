"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { ADSTERRA_SMARTLINK_UNIT } from "@/lib/adsterra-config";
import { useAdConsent } from "@/components/ads/AdConsentManager";
import { cn } from "@/lib/utils";

interface AdsterraSmartlinkProps {
  label?: string;
  description?: string;
  className?: string;
}

/**
 * Policy-compliant Adsterra Smartlink placement.
 * - Rendered ONLY as a clearly labelled sponsored external link (`rel="sponsored noopener noreferrer"`).
 * - Never attached to tool buttons, download buttons, navigation items, or automatic redirects.
 * - Respects advertising consent and route-level security exclusions.
 */
export function AdsterraSmartlink({
  label = "Explore Featured Partner Offers",
  description = "External sponsored link — opens in a new tab. Supports keeping DevToolBox 100% free.",
  className,
}: AdsterraSmartlinkProps) {
  const { canLoadSmartlink, isRouteEligible } = useAdConsent();

  if (!canLoadSmartlink || !isRouteEligible) {
    return null;
  }

  return (
    <aside
      aria-label="Sponsored external link"
      className={cn(
        "my-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-border bg-secondary/40 px-4 py-3.5 sm:flex-row sm:items-center",
        className
      )}
    >
      <div className="space-y-0.5 text-left">
        <span className="inline-block rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Sponsored Link
        </span>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <a
        href={ADSTERRA_SMARTLINK_UNIT.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/35 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
      >
        <span>{label}</span>
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </aside>
  );
}
