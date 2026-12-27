"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  preferences: boolean;
  updatedAt: string;
}

interface ConsentContextValue {
  consent: ConsentPreferences | null;
  hasResponded: boolean;
  openSettings: () => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (prefs: Omit<ConsentPreferences, "essential" | "updatedAt">) => void;
}

const CONSENT_STORAGE_KEY = "devtoolbox_consent_v1";

const ConsentContext = createContext<ConsentContextValue>({
  consent: null,
  hasResponded: false,
  openSettings: () => {},
  acceptAll: () => {},
  rejectNonEssential: () => {},
  savePreferences: () => {},
});

function syncGoogleConsentMode(analytics: boolean, advertising: boolean) {
  try {
    const w = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    const updatePayload = {
      analytics_storage: analytics ? "granted" : "denied",
      ad_storage: advertising ? "granted" : "denied",
      ad_user_data: advertising ? "granted" : "denied",
      ad_personalization: advertising ? "granted" : "denied",
    };
    if (typeof w.gtag === "function") {
      w.gtag("consent", "update", updatePayload);
    } else if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push(["consent", "update", updatePayload]);
    }
  } catch {
    // Ignore consent sync errors if scripts are blocked
  }
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentPreferences | null>(null);
  const [mounted, setMounted] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [preferences, setPreferences] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ConsentPreferences;
        const analyticsAllowed = Boolean(parsed.analytics);
        const advertisingAllowed = Boolean(parsed.advertising);
        setConsent(parsed);
        setAnalytics(analyticsAllowed);
        setAdvertising(advertisingAllowed);
        setPreferences(Boolean(parsed.preferences));
        setShowBanner(false);
        syncGoogleConsentMode(analyticsAllowed, advertisingAllowed);
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }
  }, []);

  const persist = (next: Omit<ConsentPreferences, "essential" | "updatedAt">) => {
    const record: ConsentPreferences = {
      essential: true,
      analytics: next.analytics,
      advertising: next.advertising,
      preferences: next.preferences,
      updatedAt: new Date().toISOString(),
    };
    setConsent(record);
    setAnalytics(record.analytics);
    setAdvertising(record.advertising);
    setPreferences(record.preferences);
    setShowBanner(false);
    setShowModal(false);
    syncGoogleConsentMode(record.analytics, record.advertising);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
      if (!record.preferences) {
        window.localStorage.removeItem("devtoolbox_recent_tools");
      }
    } catch {
      // Ignore storage access restrictions
    }
  };

  const acceptAll = () => {
    persist({ analytics: true, advertising: true, preferences: true });
  };

  const rejectNonEssential = () => {
    persist({ analytics: false, advertising: false, preferences: false });
  };

  const savePreferences = (prefs: Omit<ConsentPreferences, "essential" | "updatedAt">) => {
    persist(prefs);
  };

  const openSettings = () => {
    setShowModal(true);
  };

  return (
    <ConsentContext.Provider
      value={{
        consent,
        hasResponded: Boolean(consent),
        openSettings,
        acceptAll,
        rejectNonEssential,
        savePreferences,
      }}
    >
      {children}

      {mounted && showBanner && !showModal && (
        <aside
          aria-label="Cookie and privacy consent"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-xl border border-border bg-card p-5 shadow-xl"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Your Privacy &amp; Cookie Preferences</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                DevToolBox processes tool inputs locally in your browser. We use essential storage
                for core functionality (such as light/dark theme) and optional storage for recently
                used tools, analytics, and advertising where enabled. Read our{" "}
                <Link href="/privacy-policy" className="text-primary underline underline-offset-4">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/cookie-policy" className="text-primary underline underline-offset-4">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Customize
              </button>
              <button
                type="button"
                onClick={rejectNonEssential}
                className="rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}

      {mounted && showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <h2 id="consent-dialog-title" className="text-lg font-semibold text-foreground">
                  Manage Consent Preferences
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Choose which optional browser storage and third-party measurement services you allow.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close privacy preferences"
                className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4 rounded-lg border border-border bg-secondary/50 p-3.5">
                <div>
                  <p className="font-medium text-foreground">Essential Storage</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Required for theme preference, security, and saving your consent choice. Always active.
                  </p>
                </div>
                <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  Always On
                </span>
              </div>

              <label className="flex items-start justify-between gap-4 rounded-lg border border-border p-3.5 cursor-pointer hover:bg-secondary/40">
                <div>
                  <p className="font-medium text-foreground">Tool History &amp; Preferences</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Saves your recently used tools locally in your browser for quick access. Never sent to a server.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={preferences}
                  onChange={(e) => setPreferences(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                />
              </label>

              <label className="flex items-start justify-between gap-4 rounded-lg border border-border p-3.5 cursor-pointer hover:bg-secondary/40">
                <div>
                  <p className="font-medium text-foreground">Analytics (Google Analytics 4)</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Helps us understand aggregate page visits and improve tutorials when GA4 is configured.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                />
              </label>

              <label className="flex items-start justify-between gap-4 rounded-lg border border-border p-3.5 cursor-pointer hover:bg-secondary/40">
                <div>
                  <p className="font-medium text-foreground">
                    Advertising (Google AdSense / Adsterra)
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Allows optional display or native advertising placements only when enabled by
                    the publisher after approval. Tool inputs remain isolated locally in your browser.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={advertising}
                  onChange={(e) => setAdvertising(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-border pt-4">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="rounded-md border border-border px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => savePreferences({ analytics, advertising, preferences })}
                className="rounded-md border border-primary/40 bg-accent px-3.5 py-2 text-xs font-medium text-accent-foreground hover:opacity-90"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  return useContext(ConsentContext);
}
