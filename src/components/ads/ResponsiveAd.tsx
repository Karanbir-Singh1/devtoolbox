"use client";

import React, { useEffect, useState } from "react";
import { AdsterraBanner } from "@/components/ads/AdsterraBanner";
import { AdsterraNativeBanner } from "@/components/ads/AdsterraNativeBanner";

export type ResponsiveAdVariant =
  | "leaderboard-mobile" // 728x90 on desktop (>=1024px), 468x60 on tablet (640-1023px), 320x50 on mobile (<640px)
  | "desktop-sidebar" // 160x600 on desktop (>=1024px) only
  | "desktop-sidebar-short" // 160x300 on desktop (>=1024px) only (for shorter pages)
  | "rectangle" // 300x250 centered on desktop, tablet, and mobile (>=320px width)
  | "native"; // Responsive Native Banner

interface ResponsiveAdProps {
  variant: ResponsiveAdVariant;
  lazy?: boolean;
  className?: string;
}

/**
 * 3-tier viewport-aware responsive ad wrapper (Desktop / Tablet / Mobile).
 * Guarantees hidden desktop ads (728x90, 160x600, 160x300) are NEVER fetched or mounted
 * on tablet or mobile devices, preventing wasted requests, CLS, and horizontal overflow.
 */
export function ResponsiveAd({ variant, lazy, className }: ResponsiveAdProps) {
  const [viewport, setViewport] = useState<"unknown" | "xs" | "mobile" | "tablet" | "desktop">(
    "unknown"
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqTablet = window.matchMedia("(min-width: 640px)");
    const mqMin320 = window.matchMedia("(min-width: 320px)");

    const update = () => {
      if (mqDesktop.matches) {
        setViewport("desktop");
      } else if (mqTablet.matches) {
        setViewport("tablet");
      } else if (mqMin320.matches) {
        setViewport("mobile");
      } else {
        setViewport("xs");
      }
    };

    update();
    mqDesktop.addEventListener("change", update);
    mqTablet.addEventListener("change", update);
    mqMin320.addEventListener("change", update);
    return () => {
      mqDesktop.removeEventListener("change", update);
      mqTablet.removeEventListener("change", update);
      mqMin320.removeEventListener("change", update);
    };
  }, []);

  if (variant === "native") {
    return <AdsterraNativeBanner lazy={lazy ?? true} className={className} />;
  }

  if (viewport === "unknown") {
    return null;
  }

  if (variant === "rectangle") {
    // Only render 300x250 when viewport is wide enough to avoid horizontal overflow
    if (viewport === "xs") return null;
    return <AdsterraBanner unit="rectangle300x250" lazy={lazy ?? true} className={className} />;
  }

  if (variant === "desktop-sidebar") {
    if (viewport !== "desktop") return null;
    return <AdsterraBanner unit="sidebar160x600" lazy={lazy ?? false} className={className} />;
  }

  if (variant === "desktop-sidebar-short") {
    if (viewport !== "desktop") return null;
    return <AdsterraBanner unit="sidebar160x300" lazy={lazy ?? false} className={className} />;
  }

  // leaderboard-mobile: Desktop 728x90 | Tablet 468x60 | Mobile 320x50
  const unit =
    viewport === "desktop"
      ? "leaderboard728x90"
      : viewport === "tablet"
      ? "tablet468x60"
      : "mobile320x50";

  return <AdsterraBanner unit={unit} lazy={lazy ?? false} className={className} />;
}
