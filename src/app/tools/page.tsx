import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getAllToolsWithOverrides } from "@/lib/content-service";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ToolSearchDirectory } from "@/components/tools/ToolSearchDirectory";

export const metadata = buildMetadata({
  title: "All Developer, Text & Productivity Tools",
  description:
    "Browse all 22 free browser-based tools on DevToolBox including JSON Formatter, Base64 Encoder, QR Code Generator, Word Counter, and Password Generator.",
  path: "/tools",
});

export default async function AllToolsPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const tools = await getAllToolsWithOverrides();
  const initialQuery = typeof searchParams.q === "string" ? searchParams.q : "";
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "All Tools", href: "/tools" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <header className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          All Developer, Text &amp; Productivity Tools
        </h1>
        <p className="mt-3 text-base text-muted-foreground leading-relaxed">
          Search across all {tools.length} free utilities. Every tool runs locally inside your
          browser without uploading or storing your text.
        </p>
      </header>

      <ToolSearchDirectory tools={tools} initialQuery={initialQuery} />
    </div>
  );
}
