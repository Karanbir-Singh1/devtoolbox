"use client";

import Script from "next/script";
import { siteConfig } from "@/lib/config";
import { useConsent } from "@/components/consent/ConsentManager";

export function GoogleAnalytics() {
  const { consent } = useConsent();
  const gaId = siteConfig.gaMeasurementId.trim();

  // Only load Google Analytics 4 when a valid GA4 Measurement ID is configured
  // AND the user has explicitly granted analytics consent.
  if (!gaId || !/^G-[A-Z0-9]+$/i.test(gaId) || !consent?.analytics) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', {
            anonymize_ip: true
          });
        `}
      </Script>
    </>
  );
}
