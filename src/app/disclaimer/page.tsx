import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Disclaimer",
  description:
    "Important disclaimer regarding educational content, tool outputs, external links, and future advertising on DevToolBox.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Disclaimer", href: "/disclaimer" },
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
        <h1>Disclaimer</h1>
        <p className="text-sm text-muted-foreground">Last updated: December 27, 2026</p>

        <h2>1. General &amp; Educational Information</h2>
        <p>
          All tutorials, code snippets, and guides published on {siteConfig.name} are provided for
          educational and informational purposes only. Software standards, browser APIs, and best
          practices evolve over time, and examples should be reviewed and tested in your own
          environment before production deployment.
        </p>

        <h2>2. Tool Outputs, Hashing &amp; Technical Limitations</h2>
        <p>
          Although our developer tools, formatters, converters, validators, calculators, and
          generators are carefully implemented, {siteConfig.name} makes no guarantee that outputs are
          error-free for every edge case or production runtime:
        </p>
        <ul>
          <li>
            <strong>One-Way Hashing vs. Encryption:</strong> The SHA Hash Generator produces
            one-way cryptographic digests (not encryption) via Web Crypto and should not be used by
            itself without salt/key stretching (such as Argon2 or bcrypt) for password storage.
          </li>
          <li>
            <strong>Cron &amp; Timestamps:</strong> Cron schedulers vary across Linux, Kubernetes, AWS
            EventBridge, and GitHub Actions (including UTC vs. local timezone defaults). Verify the
            target scheduler&apos;s syntax and timezone before deploying schedules.
          </li>
          <li>
            <strong>Regex &amp; Schema Validation:</strong> Regular expressions execute in
            JavaScript (ECMAScript) syntax rather than PCRE, and the browser JSON Schema validator
            supports core JSON Schema keywords rather than remote <code>$ref</code> fetching.
          </li>
        </ul>
        <p>
          Do not rely solely on browser utilities without independent verification for financial,
          legal, medical, cryptographic, or safety-critical production systems.
        </p>

        <h2>3. Security Notice</h2>
        <p>
          Even though tool processing happens locally in your browser, you remain responsible for
          safeguarding sensitive credentials on your own device and using appropriate security
          controls in your applications.
        </p>

        <h2>4. External Links &amp; Advertising</h2>
        <p>
          {siteConfig.name} may link to third-party documentation and, if enabled after publisher
          approval and permitted by your consent preferences, display clearly labeled third-party
          advertisements provided by networks such as Google AdSense or Adsterra. Presence of
          third-party links or advertisements does not constitute endorsement of any advertised
          product or service. Questions? Reach out via our{" "}
          <Link href="/contact">Contact Us</Link> page.
        </p>
      </article>
    </div>
  );
}
