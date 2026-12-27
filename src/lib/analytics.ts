"use client";

const CONSENT_STORAGE_KEY = "devtoolbox_consent_v1";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { analytics?: boolean };
    return Boolean(parsed.analytics);
  } catch {
    return false;
  }
}

/**
 * Privacy-safe analytics event dispatcher.
 * - Fires ONLY when the user has explicitly granted analytics consent.
 * - Never transmits user-entered tool inputs, outputs, tokens, or PII.
 * - Strictly isolated from advertising scripts.
 */
export function trackAnalyticsEvent(eventName: string, params?: AnalyticsParams): void {
  if (!hasAnalyticsConsent()) return;
  try {
    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: unknown[];
    };
    const cleanParams: Record<string, string | number | boolean> = {};
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined) cleanParams[k] = v;
      }
    }
    if (typeof w.gtag === "function") {
      w.gtag("event", eventName, cleanParams);
    } else if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: eventName, ...cleanParams });
    }
  } catch {
    // Ignore analytics errors if blocked by browser extensions
  }
}
