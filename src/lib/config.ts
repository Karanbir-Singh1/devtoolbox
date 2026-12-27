export const PRODUCTION_SITE_URL = "https://www.devtool.quest";

function isNonCanonicalProductionHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host === "[::1]" ||
    host.endsWith(".local") ||
    host.endsWith(".example.com") ||
    host === "example.com" ||
    host.endsWith(".vercel.app")
  );
}

function normalizeSiteUrl(rawValue: string | undefined, requireProductionHttps: boolean): string {
  const raw = (rawValue || "").trim().replace(/\/+$/, "");
  if (!raw) {
    return PRODUCTION_SITE_URL;
  }

  try {
    const parsed = new URL(raw);
    const hostname = parsed.hostname.toLowerCase();

    // Always canonicalize apex/http variants of the production domain to https://www.devtool.quest
    if (hostname === "devtool.quest" || hostname === "www.devtool.quest") {
      return PRODUCTION_SITE_URL;
    }

    if (requireProductionHttps) {
      if (isNonCanonicalProductionHost(hostname) || parsed.protocol !== "https:") {
        return PRODUCTION_SITE_URL;
      }
    } else if (hostname.endsWith(".example.com") || hostname === "example.com") {
      return PRODUCTION_SITE_URL;
    }

    return parsed.origin;
  } catch {
    return PRODUCTION_SITE_URL;
  }
}

export function getSitemapBaseUrl(): string {
  return normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL, true);
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "DevToolBox",
  url: normalizeSiteUrl(
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.NODE_ENV === "production"
  ),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@devtoolbox.example.com",
  tagline: "Free Online Tools for Developers and Everyday Productivity",
  description:
    "DevToolBox provides fast, privacy-first browser tools for developers, writers, and everyday productivity, alongside practical tutorials and engineering guides.",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  adsense: {
    enabled: process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true",
    autoAds: process.env.NEXT_PUBLIC_ADSENSE_AUTO_ADS === "true",
    publisherId: process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || "",
    slots: {
      header: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HEADER || "",
      sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "",
      inContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT || "",
      footer: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER || "",
    },
    showDevPlaceholders:
      process.env.NODE_ENV === "development" &&
      process.env.NEXT_PUBLIC_SHOW_AD_SLOTS_DEV === "true",
  },
  adsterra: {
    enabled: process.env.NEXT_PUBLIC_ADSTERRA_ENABLED === "true",
    leaderboard: {
      key: (process.env.NEXT_PUBLIC_ADSTERRA_LEADERBOARD_KEY || "").trim(),
      scriptUrl: (process.env.NEXT_PUBLIC_ADSTERRA_LEADERBOARD_SCRIPT_URL || "").trim(),
    },
    mobile: {
      key: (process.env.NEXT_PUBLIC_ADSTERRA_MOBILE_KEY || "").trim(),
      scriptUrl: (process.env.NEXT_PUBLIC_ADSTERRA_MOBILE_SCRIPT_URL || "").trim(),
    },
    rectangle: {
      key: (process.env.NEXT_PUBLIC_ADSTERRA_RECTANGLE_KEY || "").trim(),
      scriptUrl: (process.env.NEXT_PUBLIC_ADSTERRA_RECTANGLE_SCRIPT_URL || "").trim(),
    },
    native: {
      containerId: (process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER_ID || "").trim(),
      scriptUrl: (process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL || "").trim(),
    },
    showDevPlaceholders:
      process.env.NODE_ENV === "development" &&
      process.env.NEXT_PUBLIC_SHOW_AD_SLOTS_DEV === "true",
  },
  newsletterConfigured:
    process.env.NEWSLETTER_ENABLED === "true" &&
    Boolean(process.env.RESEND_API_KEY && process.env.RESEND_AUDIENCE_ID),
} as const;

export function isAdSenseReady(): boolean {
  return (
    siteConfig.adsense.enabled &&
    /^ca-pub-\d{10,20}$/.test(siteConfig.adsense.publisherId.trim())
  );
}

export function isValidHttpsScriptUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function isAdsterraEnabled(): boolean {
  return siteConfig.adsterra.enabled;
}
