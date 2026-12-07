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
        <p className="text-sm text-muted-foreground">Last updated: December 7, 2026</p>

        <h2>1. General &amp; Educational Information</h2>
        <p>
          All tutorials, code snippets, and guides published on {siteConfig.name} are provided for
          educational and informational purposes only. Software standards, browser APIs, and best
          practices evolve over time, and examples should be reviewed and tested in your own
          environment before production deployment.
        </p>

        <h2>2. Tool Outputs &amp; Calculations</h2>
        <p>
          Although our developer tools, minifiers, unit converters, date calculators, and password
          generators are carefully tested, {siteConfig.name} makes no guarantee that outputs are
          error-free for every edge case. Do not rely solely on browser calculators for legal,
          medical, tax, or safety-critical engineering decisions.
        </p>

        <h2>3. Security Notice</h2>
        <p>
          Even though tool processing happens locally in your browser, you remain responsible for
          safeguarding sensitive credentials on your own device and using appropriate security
          controls in your applications.
        </p>

        <h2>4. External Links &amp; Advertising</h2>
        <p>
          {siteConfig.name} may link to third-party documentation and, if enabled after approval,
          display advertisements provided by Google AdSense. Presence of third-party links or
          advertisements does not constitute endorsement. Questions? Reach out via our{" "}
          <Link href="/contact">Contact Us</Link> page.
        </p>
      </article>
    </div>
  );
}
