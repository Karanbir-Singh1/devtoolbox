"use client";

import React, { useEffect, useRef } from "react";
import Script from "next/script";
import { isAdSenseReady, isAdsterraEnabled, siteConfig } from "@/lib/config";
import { useConsent } from "@/components/consent/ConsentManager";
import { ResponsiveAd, type ResponsiveAdVariant } from "@/components/ads/ResponsiveAd";
import { cn } from "@/lib/utils";

export type AdPlacement =
  | "header"
  | "sidebar"
  | "sidebar-short"
  | "in-content"
  | "end-of-content";

interface AdSlotProps {
  placement: AdPlacement;
  slotId?: string;
  className?: string;
}

const placementConfig: Record<
  AdPlacement,
  { label: string; minHeightClass: string; format: string }
> = {
  header: {
    label: "Top Banner Placement",
    minHeightClass: "min-h-[90px]",
    format: "horizontal",
  },
  sidebar: {
    label: "Desktop Sidebar Placement",
    minHeightClass: "min-h-[250px]",
    format: "rectangle",
  },
  "sidebar-short": {
    label: "Compact Desktop Sidebar Placement",
    minHeightClass: "min-h-[250px]",
    format: "rectangle",
  },
  "in-content": {
    label: "In-Article Placement",
    minHeightClass: "min-h-[120px]",
    format: "fluid",
  },
  "end-of-content": {
    label: "End-of-Content Placement",
    minHeightClass: "min-h-[120px]",
    format: "auto",
  },
};

function resolveEnvSlot(placement: AdPlacement): string {
  switch (placement) {
    case "header":
      return siteConfig.adsense.slots.header;
    case "sidebar":
    case "sidebar-short":
      return siteConfig.adsense.slots.sidebar;
    case "in-content":
      return siteConfig.adsense.slots.inContent;
    case "end-of-content":
      return siteConfig.adsense.slots.footer;
  }
}

/**
 * Loads the Google AdSense script once at layout level ONLY when:
 * 1. NEXT_PUBLIC_ADSENSE_ENABLED === "true"
 * 2. Valid publisher ID (ca-pub-...) is configured
 * 3. User has granted advertising consent
 */
export function AdSenseScriptLoader() {
  const { consent } = useConsent();

  if (!isAdSenseReady() || !consent?.advertising) {
    return null;
  }

  return (
    <Script
      id="google-adsense-script"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsense.publisherId}`}
    />
  );
}

function resolveResponsiveVariant(placement: AdPlacement): ResponsiveAdVariant {
  switch (placement) {
    case "header":
      return "leaderboard-mobile";
    case "sidebar":
      return "desktop-sidebar";
    case "sidebar-short":
      return "desktop-sidebar-short";
    case "in-content":
      return "rectangle";
    case "end-of-content":
      return "native";
  }
}

/**
 * Policy-compliant reusable AdSlot component.
 * - Never renders fake ads or simulates clicks/impressions.
 * - Renders Google AdSense when enabled, configured, and consented; otherwise
 *   delegates cleanly to iframe-isolated ResponsiveAd (Adsterra) when enabled.
 * - Clearly separates advertising containers from tool buttons and site navigation.
 */
export function AdSlot({ placement, slotId, className }: AdSlotProps) {
  const { consent } = useConsent();
  const adPushedRef = useRef(false);

  const effectiveSlotId = (slotId || resolveEnvSlot(placement)).trim();
  const ready = isAdSenseReady() && Boolean(effectiveSlotId) && Boolean(consent?.advertising);
  const meta = placementConfig[placement];

  useEffect(() => {
    if (!ready || adPushedRef.current) return;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
      adPushedRef.current = true;
    } catch {
      // AdSense script may not yet be loaded or may be blocked by user extension
    }
  }, [ready]);

  // If AdSense delivery is inactive and Adsterra is enabled, delegate to ResponsiveAd
  if (!ready && isAdsterraEnabled()) {
    return <ResponsiveAd variant={resolveResponsiveVariant(placement)} className={className} />;
  }

  // In production or when unconfigured, do not display empty placeholder boxes or fake ads.
  if (!ready) {
    if (siteConfig.adsense.showDevPlaceholders) {
      return (
        <aside
          aria-label={`Ad slot container (${meta.label})`}
          className={cn(
            "my-6 rounded-lg border border-dashed border-border bg-muted/40 p-4 text-center text-xs text-muted-foreground select-none",
            meta.minHeightClass,
            "flex flex-col items-center justify-center",
            className
          )}
        >
          <span className="font-medium uppercase tracking-wider text-[10px]">
            AdSense Container ({meta.label})
          </span>
          <span className="mt-1">
            Inactive until NEXT_PUBLIC_ADSENSE_ENABLED=&quot;true&quot; and valid publisher/slot IDs are set.
          </span>
        </aside>
      );
    }
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={cn(
        "my-6 rounded-lg border border-border bg-secondary/40 p-3 text-center",
        className
      )}
    >
      <p className="mb-2 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        Advertisement
      </p>
      <div className={cn("overflow-hidden", meta.minHeightClass)}>
        <ins
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={siteConfig.adsense.publisherId}
          data-ad-slot={effectiveSlotId}
          data-ad-format={meta.format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
