"use client";

import React from "react";
import { AdsterraBanner } from "@/components/ads/AdsterraBanner";
import { AdsterraNativeBanner } from "@/components/ads/AdsterraNativeBanner";
import { AdsterraSmartlink } from "@/components/ads/AdsterraSmartlink";
import { ResponsiveAd } from "@/components/ads/ResponsiveAd";

export type AdsterraFormat =
  | "leaderboard"
  | "tablet"
  | "mobile"
  | "responsive-banner"
  | "rectangle"
  | "sidebar"
  | "sidebar-short"
  | "native"
  | "smartlink";

interface AdsterraAdProps {
  format: AdsterraFormat;
  className?: string;
}

/**
 * Convenience facade delegating to the modular Adsterra components
 * (AdsterraBanner, AdsterraNativeBanner, AdsterraSmartlink, ResponsiveAd).
 */
export function AdsterraAd({ format, className }: AdsterraAdProps) {
  switch (format) {
    case "leaderboard":
      return <AdsterraBanner unit="leaderboard728x90" className={className} />;
    case "tablet":
      return <AdsterraBanner unit="tablet468x60" className={className} />;
    case "mobile":
      return <AdsterraBanner unit="mobile320x50" className={className} />;
    case "rectangle":
      return <AdsterraBanner unit="rectangle300x250" lazy className={className} />;
    case "sidebar":
      return <ResponsiveAd variant="desktop-sidebar" className={className} />;
    case "sidebar-short":
      return <ResponsiveAd variant="desktop-sidebar-short" className={className} />;
    case "native":
      return <AdsterraNativeBanner lazy className={className} />;
    case "smartlink":
      return <AdsterraSmartlink className={className} />;
    case "responsive-banner":
    default:
      return <ResponsiveAd variant="leaderboard-mobile" className={className} />;
  }
}
