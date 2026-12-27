"use client";

import { useEffect } from "react";
import { ADSTERRA_POPUNDER_UNIT } from "@/lib/adsterra-config";
import { useAdConsent } from "@/components/ads/AdConsentManager";

/**
 * Controlled Adsterra Popunder loader.
 * - Disabled by default (NEXT_PUBLIC_ADSTERRA_POPUNDER_ENABLED=false).
 * - Restricted strictly to editorial blog & tutorial routes (never tools or legal pages).
 * - Requires explicit advertising consent and deduplicates script injection across route changes.
 */
export function AdsterraPopunder() {
  const { canLoadPopunder } = useAdConsent();

  useEffect(() => {
    if (!canLoadPopunder || typeof document === "undefined") return;

    const existing = document.getElementById(ADSTERRA_POPUNDER_UNIT.scriptId);
    if (existing) return;

    const script = document.createElement("script");
    script.id = ADSTERRA_POPUNDER_UNIT.scriptId;
    script.src = ADSTERRA_POPUNDER_UNIT.scriptUrl;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    document.body.appendChild(script);

    return () => {
      // Remove script node on unmount when navigating away from eligible editorial routes
      const node = document.getElementById(ADSTERRA_POPUNDER_UNIT.scriptId);
      if (node && node.parentNode) {
        node.parentNode.removeChild(node);
      }
    };
  }, [canLoadPopunder]);

  return null;
}
