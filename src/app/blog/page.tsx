import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { getAllArticleCategories, getAllArticles } from "@/lib/content-service";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogDirectory } from "@/components/blog/BlogDirectory";
import { AdSlot } from "@/components/ads/AdSlot";

export const metadata = buildMetadata({
  title: "Engineering Blog & Developer Guides",
  description:
    "Read 20+ original developer tutorials covering JSON, REST APIs, Base64, URL encoding, HTML/CSS/JS, SQL, Git, password security, and web performance.",
  path: "/blog",
});

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { q?: string; category?: string };
}) {
  const [articles, categories] = await Promise.all([
    getAllArticles(),
    getAllArticleCategories(),
  ]);

  const initialQuery = typeof searchParams.q === "string" ? searchParams.q : "";
  const initialCategory =
    typeof searchParams.category === "string" ? searchParams.category : "all";

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <div>
        <Breadcrumbs items={breadcrumbItems} />

        <header className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            DevToolBox Engineering Blog &amp; Guides
          </h1>
          <p className="mt-3 text-base text-muted-foreground leading-relaxed">
            Practical, example-driven guides to web fundamentals, data formats, security hygiene,
            and software engineering productivity.
          </p>
        </header>
      </div>

      <AdSlot placement="header" />

      <BlogDirectory
        articles={articles}
        categories={categories}
        initialQuery={initialQuery}
        initialCategory={initialCategory}
      />
    </div>
  );
}
