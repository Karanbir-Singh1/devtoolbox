"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ADSTERRA_BANNER_UNITS,
  type AdsterraBannerUnitId,
} from "@/lib/adsterra-config";
import { enqueueAdsterraBanner } from "@/lib/adsterra-loader";
import { siteConfig } from "@/lib/config";
import { useAdConsent } from "@/components/ads/AdConsentManager";
import { cn } from "@/lib/utils";

interface AdsterraBannerProps {
  unit: AdsterraBannerUnitId;
  /** Defer script injection via IntersectionObserver for below-the-fold placements */
  lazy?: boolean;
  className?: string;
}

/**
 * Production Adsterra Display Banner component supporting all 6 official units:
 * - sidebar160x300 (160x300)
 * - sidebar160x600 (160x600)
 * - rectangle300x250 (300x250)
 * - mobile320x50 (320x50)
 * - tablet468x60 (468x60)
 * - leaderboard728x90 (728x90)
 *
 * Uses a serialized global `atOptions` queue so multiple banners on the same page
 * initialize in strict synchronous order without collisions, reserves exact dimensions
 * to prevent CLS, and optionally defers below-the-fold script loading via IntersectionObserver.
 */
export function AdsterraBanner({ unit, lazy = false, className }: AdsterraBannerProps) {
  const { pathname, canLoadDisplayAds, isRouteEligible } = useAdConsent();
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(!lazy);
  const [failed, setFailed] = useState(false);
  const asideRef = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  const spec = ADSTERRA_BANNER_UNITS[unit];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!lazy) {
      setInView(true);
      return;
    }
    setInView(false);
  }, [lazy, pathname]);

  useEffect(() => {
    if (!mounted || !lazy || inView || !canLoadDisplayAds || !isRouteEligible) return;
    const el = asideRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [canLoadDisplayAds, inView, isRouteEligible, lazy, mounted]);

  useEffect(() => {
    if (!mounted || !canLoadDisplayAds || !isRouteEligible || !inView) return;
    const container = slotRef.current;
    if (!container) return;

    setFailed(false);
    const controller = new AbortController();

    enqueueAdsterraBanner(container, spec, controller.signal).then((ok) => {
      if (!controller.signal.aborted && !ok) {
        setFailed(true);
      }
    });

    return () => {
      controller.abort();
      if (container) {
        container.innerHTML = "";
      }
    };
  }, [canLoadDisplayAds, inView, isRouteEligible, mounted, pathname, spec]);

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
      ref={asideRef}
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
        ref={slotRef}
        data-adsterra-unit={spec.id}
        className="flex w-full items-center justify-center overflow-hidden"
        style={{
          maxWidth: `${spec.width}px`,
          minHeight: `${spec.height}px`,
        }}
      />
    </aside>
  );
}
