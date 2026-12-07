"use client";

import { SlidersHorizontal } from "lucide-react";
import { useConsent } from "@/components/consent/ConsentManager";

export function ManageCookiesButton() {
  const { openSettings } = useConsent();

  return (
    <button
      type="button"
      onClick={openSettings}
      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
    >
      <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
      Open Cookie &amp; Consent Settings
    </button>
  );
}
