import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, buildMetadata } from "@/lib/seo";
import { getAllToolsWithOverrides } from "@/lib/content-service";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ToolSearchDirectory } from "@/components/tools/ToolSearchDirectory";
import { AdSlot } from "@/components/ads/AdSlot";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const hasSearchQuery = Boolean(typeof resolved.q === "string" && resolved.q.trim());
  return buildMetadata({
    title: "All 33 Free Developer, Text & Productivity Tools",
    description:
      "Browse 33 free browser tools: JSON Formatter, JSON Validator, CSS Minifier, Percentage Calculator, Base64, Regex Tester, QR Code & Password Generators.",
    path: "/tools",
    noIndex: hasSearchQuery,
  });
}

export default async function AllToolsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [tools, resolved] = await Promise.all([getAllToolsWithOverrides(), searchParams]);
  const initialQuery = typeof resolved.q === "string" ? resolved.q : "";
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "All Tools", href: "/tools" },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            buildBreadcrumbJsonLd(breadcrumbItems),
            buildCollectionPageJsonLd({
              name: "All Developer, Text & Productivity Tools",
              description:
                "Complete directory of 33 free client-side developer utilities, text tools, and productivity calculators.",
              path: "/tools",
            }),
          ]),
        }}
      />

      <div className="relative border-b border-border bg-secondary/40 hero-mesh">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dev-grid opacity-35 [mask-image:linear-gradient(to_bottom,#000_40%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />

          <header className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Complete Utility Directory
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              All Developer, Text &amp; Productivity Tools
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Search across all {tools.length} free utilities. Every tool runs locally inside your
              browser without uploading or storing your text.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <AdSlot placement="header" />
        <ToolSearchDirectory tools={tools} initialQuery={initialQuery} />
        <AdSlot placement="end-of-content" />
      </div>
    </div>
  );
}
