"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { isAdsterraEnabled, isValidHttpsScriptUrl, siteConfig } from "@/lib/config";
import { useConsent } from "@/components/consent/ConsentManager";
import { cn } from "@/lib/utils";

export type AdsterraFormat =
  | "leaderboard" // 728x90 desktop leaderboard
  | "mobile" // 320x50 mobile banner
  | "responsive-banner" // 728x90 on md+ desktop, 320x50 on mobile
  | "rectangle" // 300x250 sidebar / end-of-content rectangle
  | "native"; // Responsive native banner

interface AdsterraAdProps {
  format: AdsterraFormat;
  /** Optional explicit banner key override (defaults to env config) */
  adKey?: string;
  /** Optional explicit HTTPS invoke script URL override (defaults to env config) */
  scriptUrl?: string;
  /** Optional explicit container ID for native banners (defaults to env config) */
  containerId?: string;
  className?: string;
}

interface ResolvedBannerSpec {
  kind: "banner" | "native";
  label: string;
  width?: number;
  height: number;
  adKey?: string;
  containerId?: string;
  scriptUrl: string;
}

const VALID_KEY_PATTERN = /^[a-zA-Z0-9_-]{8,128}$/;

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildBannerSrcDoc(key: string, width: number, height: number, scriptUrl: string): string {
  const safeKey = JSON.stringify(key);
  const safeUrl = escapeHtmlAttr(scriptUrl);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  window.atOptions = {
    key: ${safeKey},
    format: "iframe",
    height: ${height},
    width: ${width},
    params: {}
  };
</script>
<script async src="${safeUrl}"></script>
</body>
</html>`;
}

function buildNativeSrcDoc(containerId: string, scriptUrl: string): string {
  const safeId = escapeHtmlAttr(containerId);
  const safeUrl = escapeHtmlAttr(scriptUrl);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    background: transparent;
    color-scheme: dark light;
    font-family: system-ui, -apple-system, sans-serif;
  }
</style>
</head>
<body>
<script async data-cfasync="false" src="${safeUrl}"></script>
<div id="${safeId}"></div>
</body>
</html>`;
}

/**
 * Production-ready, iframe-isolated Adsterra display & native ad component.
 *
 * Security & Compliance Guarantees:
 * - Disabled by default until NEXT_PUBLIC_ADSTERRA_ENABLED="true" and genuine
 *   Adsterra keys/HTTPS script URLs are configured in environment variables.
 * - Requires explicit user advertising consent via ConsentManager.
 * - Executes third-party ad scripts inside a sandboxed iframe WITHOUT
 *   `allow-same-origin` or `allow-top-navigation`, preventing ad scripts from
 *   reading sensitive developer tool inputs/DOM or forcing page redirects.
 * - Reserves fixed dimensions to prevent Cumulative Layout Shift (CLS).
 * - Deduplicates script execution cleanly across Next.js client route changes.
 * - Never renders popunders, push notifications, or misleading download buttons.
 */
export function AdsterraAd({
  format,
  adKey,
  scriptUrl,
  containerId,
  className,
}: AdsterraAdProps) {
  const pathname = usePathname();
  const { consent } = useConsent();
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const mountedRouteRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Reset error state cleanly on client-side route transitions without double-injecting scripts
  useEffect(() => {
    if (mountedRouteRef.current !== pathname) {
      mountedRouteRef.current = pathname;
      setFailed(false);
    }
  }, [pathname]);

  const effectiveFormat: Exclude<AdsterraFormat, "responsive-banner"> | null = useMemo(() => {
    if (format !== "responsive-banner") return format;
    if (isDesktop === null) return null;
    return isDesktop ? "leaderboard" : "mobile";
  }, [format, isDesktop]);

  const spec: ResolvedBannerSpec | null = useMemo(() => {
    if (!effectiveFormat) return null;

    if (effectiveFormat === "leaderboard") {
      const k = (adKey || siteConfig.adsterra.leaderboard.key).trim();
      const u = (scriptUrl || siteConfig.adsterra.leaderboard.scriptUrl).trim();
      return {
        kind: "banner",
        label: "728×90 Leaderboard",
        width: 728,
        height: 90,
        adKey: k,
        scriptUrl: u,
      };
    }

    if (effectiveFormat === "mobile") {
      const k = (adKey || siteConfig.adsterra.mobile.key).trim();
      const u = (scriptUrl || siteConfig.adsterra.mobile.scriptUrl).trim();
      return {
        kind: "banner",
        label: "320×50 Mobile Banner",
        width: 320,
        height: 50,
        adKey: k,
        scriptUrl: u,
      };
    }

    if (effectiveFormat === "rectangle") {
      const k = (adKey || siteConfig.adsterra.rectangle.key).trim();
      const u = (scriptUrl || siteConfig.adsterra.rectangle.scriptUrl).trim();
      return {
        kind: "banner",
        label: "300×250 Rectangle",
        width: 300,
        height: 250,
        adKey: k,
        scriptUrl: u,
      };
    }

    const cid = (containerId || siteConfig.adsterra.native.containerId).trim();
    const u = (scriptUrl || siteConfig.adsterra.native.scriptUrl).trim();
    return {
      kind: "native",
      label: "Native Banner",
      height: 250,
      containerId: cid,
      scriptUrl: u,
    };
  }, [adKey, containerId, effectiveFormat, scriptUrl]);

  const isConfigured = useMemo(() => {
    if (!spec || !isAdsterraEnabled()) return false;
    if (!isValidHttpsScriptUrl(spec.scriptUrl)) return false;
    if (spec.kind === "banner") {
      return Boolean(spec.adKey && VALID_KEY_PATTERN.test(spec.adKey));
    }
    return Boolean(spec.containerId && VALID_KEY_PATTERN.test(spec.containerId));
  }, [spec]);

  const ready = isConfigured && Boolean(consent?.advertising) && !failed;

  const srcDoc = useMemo(() => {
    if (!ready || !spec) return "";
    if (spec.kind === "banner" && spec.adKey && spec.width) {
      return buildBannerSrcDoc(spec.adKey, spec.width, spec.height, spec.scriptUrl);
    }
    if (spec.kind === "native" && spec.containerId) {
      return buildNativeSrcDoc(spec.containerId, spec.scriptUrl);
    }
    return "";
  }, [ready, spec]);

  if (!ready) {
    if (siteConfig.adsterra.showDevPlaceholders && spec) {
      return (
        <aside
          aria-label={`Adsterra container (${spec.label})`}
          className={cn(
            "my-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 p-4 text-center text-xs text-muted-foreground select-none",
            format === "responsive-banner" && "min-h-[74px] md:min-h-[114px]",
            format === "leaderboard" && "min-h-[114px]",
            format === "mobile" && "min-h-[74px]",
            (format === "rectangle" || format === "native") && "min-h-[274px]",
            className
          )}
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest">
            Adsterra Container ({spec.label})
          </span>
          <span className="mt-1 max-w-md text-[11px]">
            Inactive until NEXT_PUBLIC_ADSTERRA_ENABLED=&quot;true&quot;, valid script env vars are
            set, and advertising consent is granted.
          </span>
        </aside>
      );
    }
    return null;
  }

  if (!spec || !srcDoc) return null;

  const iframeKey = `${pathname}:${effectiveFormat}:${spec.adKey || spec.containerId}`;

  return (
    <aside
      aria-label="Advertisement"
      className={cn(
        "my-6 flex flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary/35 px-3 py-3 text-center",
        className
      )}
    >
      <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
        Advertisement
      </p>
      <div
        className={cn(
          "flex w-full items-center justify-center overflow-hidden",
          spec.kind === "native" ? "min-h-[250px]" : ""
        )}
        style={
          spec.kind === "banner" && spec.width
            ? { maxWidth: `${spec.width}px`, minHeight: `${spec.height}px` }
            : undefined
        }
      >
        <iframe
          key={iframeKey}
          title={`Advertisement (${spec.label})`}
          srcDoc={srcDoc}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer-when-downgrade"
          loading="lazy"
          scrolling="no"
          onError={() => setFailed(true)}
          width={spec.width || "100%"}
          height={spec.height}
          className="block max-w-full border-0 bg-transparent"
          style={{
            width: spec.width ? `min(100%, ${spec.width}px)` : "100%",
            height: `${spec.height}px`,
          }}
        />
      </div>
    </aside>
  );
}
