import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, buildMetadata } from "@/lib/seo";
import { getAllArticleCategories, getAllArticles } from "@/lib/content-service";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogDirectory } from "@/components/blog/BlogDirectory";
import { AdSlot } from "@/components/ads/AdSlot";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const hasFilterParam = Boolean(
    (typeof resolved.q === "string" && resolved.q.trim()) ||
      (typeof resolved.category === "string" &&
        resolved.category.trim() &&
        resolved.category !== "all")
  );
  return buildMetadata({
    title: "Developer Blog — REST API, HTTP & JSON Guides",
    description:
      "Read 20 practical engineering guides on REST APIs, HTTP status codes (2xx, 3xx, 4xx, 5xx), JSON validation, CSS minification, SQL, Git, and web speed.",
    path: "/blog",
    noIndex: hasFilterParam,
  });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const [articles, categories, resolved] = await Promise.all([
    getAllArticles(),
    getAllArticleCategories(),
    searchParams,
  ]);

  const initialQuery = typeof resolved.q === "string" ? resolved.q : "";
  const initialCategory =
    typeof resolved.category === "string" ? resolved.category : "all";

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            buildBreadcrumbJsonLd(breadcrumbItems),
            buildCollectionPageJsonLd({
              name: "DevTool.quest Engineering Blog & Guides",
              description:
                "Practical, example-driven guides covering REST APIs, HTTP status codes, JSON validation, web performance, SQL, Git, and security.",
              path: "/blog",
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
              Technical Editorial · {articles.length} Guides
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              DevTool.quest Engineering Blog &amp; Guides
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Practical, example-driven guides to web fundamentals, data formats, security hygiene,
              and software engineering productivity.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <AdSlot placement="header" />

        <BlogDirectory
          articles={articles}
          categories={categories}
          initialQuery={initialQuery}
          initialCategory={initialCategory}
        />

        <AdSlot placement="end-of-content" />
      </div>
    </div>
  );
}
