"use client";

import React, { useEffect, useRef, useState } from "react";
import { ADSTERRA_NATIVE_UNIT } from "@/lib/adsterra-config";
import { siteConfig } from "@/lib/config";
import { useAdConsent } from "@/components/ads/AdConsentManager";
import { cn } from "@/lib/utils";

interface AdsterraNativeBannerProps {
  lazy?: boolean;
  className?: string;
}

const NATIVE_SCRIPT_ID = "adsterra-native-banner-script";

/**
 * Production Adsterra Native Banner component.
 * Follows Adsterra's official asynchronous Native Banner integration while guaranteeing
 * a single active container ID (`container-2eda902b19fcfc172cd3f5da482b40f6`) per page,
 * lazy below-the-fold initialization via IntersectionObserver, and clean App Router teardown.
 */
export function AdsterraNativeBanner({ lazy = true, className }: AdsterraNativeBannerProps) {
  const { pathname, canLoadNativeAds, isRouteEligible } = useAdConsent();
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(!lazy);
  const [failed, setFailed] = useState(false);
  const asideRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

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
    if (!mounted || !lazy || inView || !canLoadNativeAds || !isRouteEligible) return;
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
      { rootMargin: "300px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [canLoadNativeAds, inView, isRouteEligible, lazy, mounted]);

  useEffect(() => {
    if (!mounted || !canLoadNativeAds || !isRouteEligible || !inView) return;
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof document === "undefined") return;

    // Prevent duplicate container IDs if multiple Native Banners are ever mounted simultaneously
    const existingOther = document.getElementById(ADSTERRA_NATIVE_UNIT.containerId);
    if (existingOther && !wrapper.contains(existingOther)) {
      return;
    }

    setFailed(false);
    wrapper.innerHTML = "";

    const prevScript = document.getElementById(NATIVE_SCRIPT_ID);
    if (prevScript && prevScript.parentNode) {
      prevScript.parentNode.removeChild(prevScript);
    }

    const container = document.createElement("div");
    container.id = ADSTERRA_NATIVE_UNIT.containerId;

    const script = document.createElement("script");
    script.id = NATIVE_SCRIPT_ID;
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.src = ADSTERRA_NATIVE_UNIT.scriptUrl;
    script.onerror = () => setFailed(true);

    wrapper.appendChild(script);
    wrapper.appendChild(container);

    return () => {
      if (wrapper) {
        wrapper.innerHTML = "";
      }
      const node = document.getElementById(NATIVE_SCRIPT_ID);
      if (node && node.parentNode) {
        node.parentNode.removeChild(node);
      }
    };
  }, [canLoadNativeAds, inView, isRouteEligible, mounted, pathname]);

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
      ref={asideRef}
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
        ref={wrapperRef}
        className="w-full overflow-hidden"
        style={{ minHeight: `${ADSTERRA_NATIVE_UNIT.minHeight}px` }}
      />
    </aside>
  );
}
