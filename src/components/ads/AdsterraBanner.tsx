"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ADSTERRA_BANNER_UNITS,
  type AdsterraBannerUnitId,
} from "@/lib/adsterra-config";
import { siteConfig } from "@/lib/config";
import { useAdConsent } from "@/components/ads/AdConsentManager";
import { cn } from "@/lib/utils";

interface AdsterraBannerProps {
  unit: AdsterraBannerUnitId;
  className?: string;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildIsolatedBannerDocument(
  key: string,
  width: number,
  height: number,
  scriptUrl: string
): string {
  const safeKey = JSON.stringify(key);
  const safeUrl = escapeAttr(scriptUrl);

  // Execute synchronous atOptions assignment immediately before the Adsterra invoke script
  // inside its own sandboxed iframe document so global atOptions never collides across slots.
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key': ${safeKey},
    'format': 'iframe',
    'height': ${height},
    'width': ${width},
    'params': {}
  };
</script>
<script data-cfasync="false" src="${safeUrl}"></script>
</body>
</html>`;
}

/**
 * Isolated Adsterra iframe banner supporting:
 * - sidebar160x600 (160x600)
 * - rectangle300x250 (300x250)
 * - mobile320x50 (320x50)
 * - leaderboard728x90 (728x90)
 *
 * Security & Performance:
 * - Never executes during SSR or build time (client-only mount guard).
 * - Runs inside sandboxed iframe WITHOUT allow-same-origin or allow-top-navigation.
 * - Reserves exact banner dimensions to prevent CLS.
 */
export function AdsterraBanner({ unit, className }: AdsterraBannerProps) {
  const { pathname, canLoadDisplayAds, isRouteEligible } = useAdConsent();
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);
  const lastPathRef = useRef<string | null>(null);

  const spec = ADSTERRA_BANNER_UNITS[unit];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (lastPathRef.current !== pathname) {
      lastPathRef.current = pathname;
      setFailed(false);
    }
  }, [pathname]);

  const srcDoc = useMemo(() => {
    if (!mounted || !canLoadDisplayAds || failed) return "";
    return buildIsolatedBannerDocument(spec.key, spec.width, spec.height, spec.scriptUrl);
  }, [canLoadDisplayAds, failed, mounted, spec.height, spec.key, spec.scriptUrl, spec.width]);

  if (!mounted || !isRouteEligible) {
    return null;
  }

  if (!canLoadDisplayAds || failed) {
    if (siteConfig.adsterra.showDevPlaceholders && !failed) {
      return (
        <aside
          aria-label={`Adsterra preview (${spec.label})`}
          className={cn(
            "my-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 p-3 text-center text-xs text-muted-foreground select-none",
            className
          )}
          style={{ minHeight: `${spec.height + 34}px` }}
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest">
            Adsterra ({spec.label})
          </span>
          <span className="mt-1 text-[11px]">
            Waiting for NEXT_PUBLIC_ADSTERRA_ENABLED + DISPLAY_ENABLED + user consent.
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
        "my-6 flex flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary/35 px-3 py-3 text-center",
        className
      )}
    >
      <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        Advertisement
      </p>
      <div
        className="flex w-full items-center justify-center overflow-hidden"
        style={{
          maxWidth: `${spec.width}px`,
          minHeight: `${spec.height}px`,
        }}
      >
        <iframe
          key={`${pathname}:${spec.id}:${spec.key}`}
          title={`Advertisement — ${spec.label}`}
          srcDoc={srcDoc}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer-when-downgrade"
          loading="lazy"
          scrolling="no"
          onError={() => setFailed(true)}
          width={spec.width}
          height={spec.height}
          className="block max-w-full border-0 bg-transparent"
          style={{
            width: `min(100%, ${spec.width}px)`,
            height: `${spec.height}px`,
          }}
        />
      </div>
    </aside>
  );
}
