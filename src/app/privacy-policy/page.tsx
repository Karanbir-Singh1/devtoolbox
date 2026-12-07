import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ManageCookiesButton } from "@/components/consent/ManageCookiesButton";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Read DevToolBox's Privacy Policy explaining local browser processing, optional analytics, advertising technologies, cookies, and contact options.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Privacy Policy", href: "/privacy-policy" },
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
        <h1>Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: December 7, 2026</p>

        <p>
          {siteConfig.name} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) values your privacy.
          This Privacy Policy explains what information is processed when you visit{" "}
          <code>{siteConfig.url}</code>, how our browser-based tools handle input data, and how
          optional analytics and advertising technologies behave when enabled.
        </p>

        <h2>1. Tool Input Data Processing</h2>
        <p>
          All developer utilities, text utilities, and productivity calculators on {siteConfig.name}{" "}
          (including the JSON Formatter, Base64 Encoder/Decoder, Password Generator, QR Code
          Generator, and Word Counter) execute locally inside your web browser. Text, code, or
          values you enter into these tools are <strong>not</strong> uploaded to or stored on our
          application servers.
        </p>

        <h2>2. Information You Voluntarily Provide</h2>
        <p>
          If you submit a message through our <Link href="/contact">Contact Us</Link> form (or
          subscribe to an optional newsletter when enabled), we collect the name, email address,
          and message content you submit so we can respond to your inquiry. We may store a one-way
          cryptographic hash of request metadata solely for spam prevention and rate limiting.
        </p>

        <h2>3. Local Storage and Cookies</h2>
        <p>We separate browser storage into clear categories:</p>
        <ul>
          <li>
            <strong>Essential Storage:</strong> Stores your light/dark theme preference and your
            privacy consent decision.
          </li>
          <li>
            <strong>Tool History Preferences (Optional):</strong> If you opt in to &quot;Tool
            History &amp; Preferences,&quot; we store a short list of your recently visited tool
            slugs in your browser&apos;s <code>localStorage</code>. This list never leaves your
            device.
          </li>
          <li>
            <strong>Analytics &amp; Advertising (Optional):</strong> Loaded only when configured by
            the site operator and consented to by you.
          </li>
        </ul>

        <div className="my-5">
          <ManageCookiesButton />
        </div>

        <h2>4. Analytics (Google Analytics 4)</h2>
        <p>
          When configured via a Google Analytics 4 Measurement ID and permitted by your consent
          preferences, Google Analytics collects aggregate usage statistics (such as page views,
          approximate region, browser type, and referring URLs) to help us improve site reliability
          and educational content.
        </p>

        <h2>5. Advertising Technologies (Google AdSense)</h2>
        <p>
          If and when Google AdSense is enabled on this site after publisher approval, Google and
          its partners may use cookies or similar identifiers to serve and measure advertisements
          based on your consent preferences. Users in applicable jurisdictions can review or update
          their advertising consent choices at any time using our consent preferences modal, or manage
          Google ad personalization via{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          .
        </p>

        <h2>6. Third-Party Links</h2>
        <p>
          Our tutorials and articles may link to external documentation or third-party resources.
          We are not responsible for the privacy practices of external websites.
        </p>

        <h2>7. Your Choices &amp; Contact</h2>
        <p>
          You can clear browser storage at any time, withdraw non-essential consent via our Cookie
          Settings dialog, or contact us regarding stored contact submissions at{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>
      </article>
    </div>
  );
}
