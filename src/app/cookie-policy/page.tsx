import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ManageCookiesButton } from "@/components/consent/ManageCookiesButton";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "Details on how DevToolBox uses essential browser storage, optional tool history, analytics cookies, and future advertising cookies.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Cookie Policy", href: "/cookie-policy" },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <article className="article-prose">
        <h1>Cookie Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: December 27, 2026</p>

        <p>
          This Cookie Policy explains how {siteConfig.name} uses cookies and browser{" "}
          <code>localStorage</code>, and how you can control them.
        </p>

        <h2>1. Categories of Cookies &amp; Local Storage</h2>
        <ul>
          <li>
            <strong>Essential Storage:</strong> Stores your light/dark theme (
            <code>devtoolbox_theme</code>) and your consent preferences (
            <code>devtoolbox_consent_v1</code>). Essential storage does not track you across sites.
          </li>
          <li>
            <strong>Preference Storage (Opt-In):</strong> Stores your recently used tools locally (
            <code>devtoolbox_recent_tools</code>) only if you enable &quot;Tool History &amp;
            Preferences.&quot;
          </li>
          <li>
            <strong>Analytics &amp; Tag Management (Opt-In):</strong> We load Google Tag Manager (
            <code>GTM-PQ9CB9FF</code>). When Google Analytics 4 is active and enabled in your
            consent settings, GA4 sets first-party measurement cookies (such as <code>_ga</code>) to
            understand aggregate traffic patterns.
          </li>
          <li>
            <strong>Advertising Cookies &amp; Consent Mode v2 (Opt-In):</strong> We send Google
            Consent Mode v2 signals defaulting to <code>denied</code> for advertising and analytics
            storage until you grant consent. Only if third-party advertising networks (such as
            Google AdSense or Adsterra display/native banners) are enabled by the publisher after
            approval and permitted by your consent settings may those partners set advertising
            cookies or similar identifiers to deliver, frequency-cap, and measure ads.
          </li>
        </ul>

        <h2>2. Managing Your Consent</h2>
        <p>
          You can update or withdraw consent for optional storage, analytics, and advertising at
          any time using the button below or the &quot;Cookie Settings&quot; link in the site
          footer:
        </p>
        <div className="my-5">
          <ManageCookiesButton />
        </div>

        <h2>3. Browser-Level Controls</h2>
        <p>
          Most web browsers allow you to block or delete cookies and site storage in privacy
          settings. Note that clearing site storage will also reset your saved theme and consent
          preferences. For more details on how we handle personal data, see our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </article>
    </div>
  );
}
