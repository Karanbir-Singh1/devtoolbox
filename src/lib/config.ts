export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "DevToolBox",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://devtoolbox.example.com").replace(/\/+$/, ""),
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
