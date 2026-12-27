"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ADSTERRA_NATIVE_UNIT } from "@/lib/adsterra-config";
import { siteConfig } from "@/lib/config";
import { useAdConsent } from "@/components/ads/AdConsentManager";
import { cn } from "@/lib/utils";

interface AdsterraNativeBannerProps {
  className?: string;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildIsolatedNativeDocument(containerId: string, scriptUrl: string): string {
  const safeId = escapeAttr(containerId);
  const safeUrl = escapeAttr(scriptUrl);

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
    background: transparent;
    color-scheme: dark light;
    font-family: system-ui, -apple-system, sans-serif;
    overflow-x: hidden;
  }
</style>
</head>
<body>
<script async fetchpriority="high" data-cfasync="false" src="${safeUrl}"></script>
<div id="${safeId}"></div>
</body>
</html>`;
}

/**
 * Isolated Adsterra Native Banner component.
 * Renders inside a sandboxed iframe so the native container ID
 * (`container-2eda902b19fcfc172cd3f5da482b40f6`) never collides in the main DOM
 * and ad scripts cannot access parent tool inputs or application state.
 */
export function AdsterraNativeBanner({ className }: AdsterraNativeBannerProps) {
  const { pathname, canLoadNativeAds, isRouteEligible } = useAdConsent();
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);
  const lastPathRef = useRef<string | null>(null);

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
    if (!mounted || !canLoadNativeAds || failed) return "";
    return buildIsolatedNativeDocument(
      ADSTERRA_NATIVE_UNIT.containerId,
      ADSTERRA_NATIVE_UNIT.scriptUrl
    );
  }, [canLoadNativeAds, failed, mounted]);

  if (!mounted || !isRouteEligible) {
    return null;
  }

  if (!canLoadNativeAds || failed) {
    if (siteConfig.adsterra.showDevPlaceholders && !failed) {
      return (
        <aside
          aria-label="Adsterra Native Banner preview"
          className={cn(
            "my-6 flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 p-4 text-center text-xs text-muted-foreground select-none",
            className
          )}
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest">
            Adsterra (Native Banner)
          </span>
          <span className="mt-1 text-[11px]">
            Waiting for NEXT_PUBLIC_ADSTERRA_ENABLED + NATIVE_ENABLED + user consent.
          </span>
        </aside>
      );
    }
    return null;
  }

  return (
    <aside
      aria-label="Sponsored Content"
      className={cn(
        "my-6 flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary/35 px-3 py-3 text-center",
        className
      )}
    >
      <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        Sponsored
      </p>
      <div
        className="w-full overflow-hidden"
        style={{ minHeight: `${ADSTERRA_NATIVE_UNIT.minHeight}px` }}
      >
        <iframe
          key={`${pathname}:native:${ADSTERRA_NATIVE_UNIT.containerId}`}
          title="Sponsored — Native Banner"
          srcDoc={srcDoc}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer-when-downgrade"
          loading="lazy"
          onError={() => setFailed(true)}
          className="block w-full border-0 bg-transparent"
          style={{
            minHeight: `${ADSTERRA_NATIVE_UNIT.minHeight}px`,
            height: `${ADSTERRA_NATIVE_UNIT.minHeight}px`,
          }}
        />
      </div>
    </aside>
  );
}
