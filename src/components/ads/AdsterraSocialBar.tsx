"use client";

import { useEffect } from "react";
import { ADSTERRA_SOCIAL_BAR_UNIT } from "@/lib/adsterra-config";
import { useAdConsent } from "@/components/ads/AdConsentManager";

/**
 * Controlled Adsterra Social Bar loader.
 * - Disabled by default (NEXT_PUBLIC_ADSTERRA_SOCIAL_BAR_ENABLED=false).
 * - Restricted strictly to editorial blog & tutorial routes (never tools or legal pages).
 * - Requires explicit advertising consent and deduplicates script injection across route changes.
 */
export function AdsterraSocialBar() {
  const { canLoadSocialBar } = useAdConsent();

  useEffect(() => {
    if (!canLoadSocialBar || typeof document === "undefined") return;

    const existing = document.getElementById(ADSTERRA_SOCIAL_BAR_UNIT.scriptId);
    if (existing) return;

    const script = document.createElement("script");
    script.id = ADSTERRA_SOCIAL_BAR_UNIT.scriptId;
    script.src = ADSTERRA_SOCIAL_BAR_UNIT.scriptUrl;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    document.body.appendChild(script);

    return () => {
      const node = document.getElementById(ADSTERRA_SOCIAL_BAR_UNIT.scriptId);
      if (node && node.parentNode) {
        node.parentNode.removeChild(node);
      }
    };
  }, [canLoadSocialBar]);

  return null;
}
