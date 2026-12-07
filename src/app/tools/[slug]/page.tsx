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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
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

      <Breadcrumbs items={breadcrumbItems} />

      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <ToolIcon name={tool.iconName} className="h-6 w-6" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={categoryInfo.href}
                className="text-xs font-semibold text-primary hover:underline underline-offset-4"
              >
                {categoryInfo.name}
              </Link>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                Runs Locally in Browser
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {tool.name}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
              {tool.description}
            </p>
          </div>
        </div>
      </header>

      {/* Interactive Tool Workspace */}
      <ToolWorkbench tool={tool} />

      {/* Educational Documentation & Instructions (well separated from interactive controls) */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section
          aria-labelledby="how-to-use-heading"
          className="rounded-xl border border-border bg-card p-6 shadow-card"
        >
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="how-to-use-heading" className="text-lg font-bold text-foreground">
              How to Use {tool.name}
            </h2>
          </div>
          <ol className="list-decimal pl-5 space-y-2.5 text-sm text-muted-foreground leading-relaxed">
            {tool.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="about-tool-heading"
          className="rounded-xl border border-border bg-card p-6 shadow-card"
        >
          <div className="flex items-center gap-2 mb-4">
            <Info className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="about-tool-heading" className="text-lg font-bold text-foreground">
              About This Utility
            </h2>
          </div>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            {tool.explanation.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </section>
      </div>

      {/* Tool-specific FAQs */}
      <section aria-labelledby="tool-faq-heading" className="mt-10">
        <div className="flex items-center gap-2 mb-4">
          <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="tool-faq-heading" className="text-xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-3">
          {tool.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border bg-card p-4 shadow-card"
            >
              <summary className="cursor-pointer list-none font-semibold text-sm text-foreground flex items-center justify-between gap-4">
                <span>{faq.question}</span>
                <span className="text-primary text-base leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="my-10">
        <AdSlot placement="end-of-content" />
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section aria-labelledby="related-tools-heading" className="mt-12">
          <h2 id="related-tools-heading" className="text-xl font-bold text-foreground mb-4">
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
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="related-guides-heading" className="text-xl font-bold text-foreground">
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
  );
}
