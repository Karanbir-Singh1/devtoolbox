"use client";

import React, { useEffect, useState } from "react";
import { AdsterraBanner } from "@/components/ads/AdsterraBanner";
import { AdsterraNativeBanner } from "@/components/ads/AdsterraNativeBanner";

export type ResponsiveAdVariant =
  | "leaderboard-mobile" // 728x90 on >=768px desktop, 320x50 on <768px mobile
  | "desktop-sidebar" // 160x600 on >=1024px desktop only (never loaded on mobile/tablet)
  | "rectangle" // 300x250 centered across desktop, tablet, and mobile
  | "native"; // Responsive Native Banner

interface ResponsiveAdProps {
  variant: ResponsiveAdVariant;
  className?: string;
}

/**
 * Viewport-aware responsive ad wrapper.
 * Ensures desktop-only ads (728x90, 160x600) are NEVER fetched or mounted on mobile screens,
 * preventing wasted requests, CLS, and horizontal overflow.
 */
export function ResponsiveAd({ variant, className }: ResponsiveAdProps) {
  const [viewport, setViewport] = useState<"unknown" | "mobile" | "tablet" | "desktop">("unknown");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqTablet = window.matchMedia("(min-width: 768px)");

    const update = () => {
      if (mqDesktop.matches) {
        setViewport("desktop");
      } else if (mqTablet.matches) {
        setViewport("tablet");
      } else {
        setViewport("mobile");
      }
    };

    update();
    mqDesktop.addEventListener("change", update);
    mqTablet.addEventListener("change", update);
    return () => {
      mqDesktop.removeEventListener("change", update);
      mqTablet.removeEventListener("change", update);
    };
  }, []);

  if (variant === "rectangle") {
    return <AdsterraBanner unit="rectangle300x250" className={className} />;
  }

  if (variant === "native") {
    return <AdsterraNativeBanner className={className} />;
  }

  if (viewport === "unknown") {
    return null;
  }

  if (variant === "desktop-sidebar") {
    if (viewport !== "desktop") return null;
    return <AdsterraBanner unit="sidebar160x600" className={className} />;
  }

  // leaderboard-mobile: 728x90 on tablet/desktop (>=768px), 320x50 on mobile (<768px)
  return (
    <AdsterraBanner
      unit={viewport === "mobile" ? "mobile320x50" : "leaderboard728x90"}
      className={className}
    />
  );
}
