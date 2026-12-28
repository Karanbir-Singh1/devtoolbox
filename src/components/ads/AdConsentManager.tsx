"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "@/components/consent/ConsentManager";
import { siteConfig } from "@/lib/config";
import {
  isAdEligiblePathname,
  isEditorialExperimentPathname,
} from "@/lib/adsterra-config";

export interface AdConsentState {
  pathname: string;
  hasAdvertisingConsent: boolean;
  isRouteEligible: boolean;
  isEditorialExperimentEligible: boolean;
  canLoadDisplayAds: boolean;
  canLoadNativeAds: boolean;
  canLoadSmartlink: boolean;
  canLoadPopunder: boolean;
  canLoadSocialBar: boolean;
  openConsentSettings: () => void;
}

/**
 * Centralized advertising consent, feature-flag, and route-eligibility gate.
 * Ensures no advertising script loads during SSR, before advertising consent,
 * or on excluded legal/contact/security-sensitive tool routes.
 */
export function useAdConsent(): AdConsentState {
  const pathname = usePathname() || "";
  const { consent, openSettings } = useConsent();

  const hasAdvertisingConsent = Boolean(consent?.advertising);
  const isRouteEligible = isAdEligiblePathname(pathname);
  const isEditorialExperimentEligible = isEditorialExperimentPathname(pathname);

  const adsterraMaster = siteConfig.adsterra.enabled && hasAdvertisingConsent && isRouteEligible;

  return {
    pathname,
    hasAdvertisingConsent,
    isRouteEligible,
    isEditorialExperimentEligible,
    canLoadDisplayAds: adsterraMaster && siteConfig.adsterra.displayEnabled,
    canLoadNativeAds: adsterraMaster && siteConfig.adsterra.nativeEnabled,
    canLoadSmartlink: adsterraMaster && siteConfig.adsterra.smartlinkEnabled,
    canLoadPopunder:
      adsterraMaster &&
      isEditorialExperimentEligible &&
      siteConfig.adsterra.popunderEnabled,
    canLoadSocialBar:
      adsterraMaster &&
      isEditorialExperimentEligible &&
      siteConfig.adsterra.socialBarEnabled,
    openConsentSettings: openSettings,
  };
}

interface AdConsentManagerProps {
  children: React.ReactNode;
  format?: "display" | "native" | "popunder" | "social-bar";
}

/**
 * Declarative wrapper that renders ad children only when consent,
 * feature flags, and route security rules all pass on the client.
 */
export function AdConsentManager({ children, format = "display" }: AdConsentManagerProps) {
  const state = useAdConsent();

  const allowed =
    format === "display"
      ? state.canLoadDisplayAds
      : format === "native"
      ? state.canLoadNativeAds
      : format === "popunder"
      ? state.canLoadPopunder
      : state.canLoadSocialBar;

  if (!allowed) return null;
  return <>{children}</>;
}
