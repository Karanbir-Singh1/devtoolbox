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
        <p className="text-sm text-muted-foreground">Last updated: December 27, 2026</p>

        <p>
          {siteConfig.name} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) values your privacy.
          This Privacy Policy explains what information is processed when you visit{" "}
          <code>{siteConfig.url}</code>, how our browser-based tools handle input data, and how
          optional analytics and advertising technologies behave when enabled.
        </p>

        <h2>1. Tool Input Data Processing</h2>
        <p>
          All 33 developer, data conversion, security, text, and productivity utilities on{" "}
          {siteConfig.name} (including JSON Formatter, JSON Schema Validator, Regex Tester, SHA
          Hash Generator, Base64 Image Converter, Password Generator, and Text Diff Checker) execute
          locally inside your web browser. Text, files, code, hashes, or values you enter into these
          tools are <strong>not</strong> uploaded to or stored on our application servers.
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

        <h2>4. Tag Management &amp; Analytics (GTM &amp; Google Analytics 4)</h2>
        <p>
          We use Google Tag Manager (container <code>GTM-PQ9CB9FF</code>) to load and manage site
          tags cleanly. When Google Analytics 4 is configured via a Measurement ID and permitted by
          your consent preferences, Google Analytics collects aggregate usage statistics (such as
          page views, approximate region, browser type, and referring URLs) to help us improve site
          reliability and educational content.
        </p>

        <h2>5. Third-Party Advertising Technologies (Google AdSense &amp; Adsterra)</h2>
        <p>
          To keep our developer tools and tutorials free, {siteConfig.name} supports optional
          third-party display and native advertising integrations that remain inactive unless
          explicitly enabled by the site operator after publisher approval and permitted by your
          consent preferences:
        </p>
        <ul>
          <li>
            <strong>Google AdSense &amp; Consent Mode v2:</strong> Google AdSense verification
            (publisher <code>ca-pub-3256696272897164</code>) is present on this site, and we
            transmit Google Consent Mode v2 signals (<code>ad_storage</code>,{" "}
            <code>ad_user_data</code>, <code>ad_personalization</code>, and{" "}
            <code>analytics_storage</code>) defaulting to <code>denied</code> until you update your
            preferences. If Google AdSense delivery is active, Google and its partners may use
            cookies or similar identifiers to serve and measure ads. Learn more at{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google&apos;s Partner Sites Policy
            </a>{" "}
            or manage preferences via{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
              Google Ads Settings
            </a>
            .
          </li>
          <li>
            <strong>Adsterra (Display &amp; Native Banners):</strong> When enabled by the site
            operator and consented to by you, Adsterra display banners (728×90, 320×50, 300×250,
            160×600) and Native Banners may use cookies, IP-derived approximate region, or browser
            metadata to deliver and measure non-adult advertisements. Display and Native banners on{" "}
            {siteConfig.name} are isolated inside sandboxed iframes so ad scripts cannot read text
            or code entered into our browser tools, and advertising is completely disabled on legal
            pages and security-sensitive tools (such as the Password Generator, SHA Hash Generator,
            Base64 Encoder, and UUID Generator). Optional editorial formats (such as Popunder or
            Social Bar) remain disabled by default unless separately enabled for controlled tests
            on blog and tutorial pages with your consent. Review Adsterra&apos;s data practices in
            the{" "}
            <a
              href="https://adsterra.com/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Adsterra Privacy Policy
            </a>
            .
          </li>
        </ul>

        <h2>6. Third-Party Links</h2>
        <p>
          Our tutorials and articles may link to external documentation or third-party resources.
          We are not responsible for the privacy practices of external websites.
        </p>

        <h2>7. Your Privacy Rights &amp; Choices</h2>
        <p>
          Depending on your region, you may have the right to request access to, correction of, or
          deletion of personal contact inquiry data you previously submitted, as well as the right to
          withdraw consent for non-essential cookies and analytics at any time. You can clear browser{" "}
          <code>localStorage</code> directly, adjust choices via our Cookie Settings dialog, or
          reach us through our <Link href="/contact">Contact Us page</Link>
          {!siteConfig.contactEmail.includes("example.com") ? (
            <>
              {" "}
              or at <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            </>
          ) : null}
          .
        </p>
      </article>
    </div>
  );
}
