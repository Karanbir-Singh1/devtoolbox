import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, CheckCircle2, HelpCircle, Info, ShieldCheck } from "lucide-react";
import { TOOLS, TOOL_CATEGORIES, getRelatedTools, getToolBySlug } from "@/data/tools";
import { getArticlesForTool } from "@/data/articles";
import { getAllToolsWithOverrides } from "@/lib/content-service";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ToolWorkbench } from "@/components/tools/ToolWorkbench";
import { ToolCard } from "@/components/tools/ToolCard";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { ToolIcon } from "@/components/icons/ToolIcon";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export async function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const tool = getToolBySlug(params.slug);
  if (!tool) {
    return buildMetadata({
      title: "Tool Not Found",
      description: "The requested tool could not be found.",
      path: `/tools/${params.slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${tool.name} — Free Online ${tool.categoryLabel}`,
    description: tool.description,
    path: `/tools/${tool.slug}`,
  });
}

export default async function ToolDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const allTools = await getAllToolsWithOverrides();
  const tool = allTools.find((t) => t.slug === params.slug);
  if (!tool) {
    notFound();
  }

  const categoryInfo = TOOL_CATEGORIES[tool.category];
  const relatedTools = getRelatedTools(tool);
  const relatedArticles = getArticlesForTool(tool.slug, tool.relatedArticleSlugs);

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools" },
    { name: categoryInfo.name, href: categoryInfo.href },
    { name: tool.name, href: `/tools/${tool.slug}` },
  ];

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.description,
    url: `${siteConfig.url}/tools/${tool.slug}`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            webAppJsonLd,
            buildBreadcrumbJsonLd(breadcrumbItems),
            buildFaqJsonLd(tool.faqs),
          ]),
        }}
      />

      {/* Architectural Tool Header Band */}
      <div className="relative border-b border-border bg-secondary/40 hero-mesh">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dev-grid opacity-35 [mask-image:linear-gradient(to_bottom,#000_40%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />

          <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-glow">
                <ToolIcon name={tool.iconName} className="h-6 w-6" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={categoryInfo.href}
                    className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary transition-colors hover:bg-primary/15"
                  >
                    {categoryInfo.name}
                  </Link>
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Runs Locally in Browser
                  </span>
                </div>
                <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {tool.name}
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {tool.description}
                </p>
              </div>
            </div>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Interactive Tool Workspace */}
        <ToolWorkbench tool={tool} />

        {/* Educational Documentation & Instructions */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="how-to-use-heading"
            className="rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 id="how-to-use-heading" className="font-display text-lg font-bold text-foreground">
                How to Use {tool.name}
              </h2>
            </div>
            <ol className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {tool.instructions.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold text-primary">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="about-tool-heading"
            className="rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 id="about-tool-heading" className="font-display text-lg font-bold text-foreground">
                About This Utility
              </h2>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {tool.explanation.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </section>
        </div>

        {/* Tool-specific FAQs */}
        <section aria-labelledby="tool-faq-heading" className="mt-12">
          <div className="mb-5 flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="tool-faq-heading" className="font-display text-xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={tool.faqs} />
        </section>

        <div className="my-10">
          <AdSlot placement="end-of-content" />
        </div>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section aria-labelledby="related-tools-heading" className="mt-12">
            <h2
              id="related-tools-heading"
              className="mb-5 font-display text-xl font-bold text-foreground"
            >
              Related Tools
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.slug} tool={rel} />
              ))}
            </div>
          </section>
        )}

        {/* Related Educational Articles */}
        {relatedArticles.length > 0 && (
          <section aria-labelledby="related-guides-heading" className="mt-12">
            <div className="mb-5 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2
                id="related-guides-heading"
                className="font-display text-xl font-bold text-foreground"
              >
                Related Tutorials &amp; Guides
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {relatedArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
