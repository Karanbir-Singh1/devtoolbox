import Link from "next/link";
import { Calendar, Clock, HelpCircle, Tag, User, Wrench } from "lucide-react";
import type { Article } from "@/types/article";
import type { ToolDefinition } from "@/types/tool";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AdSlot } from "@/components/ads/AdSlot";
import { AdsterraPopunder } from "@/components/ads/AdsterraPopunder";
import { AdsterraSmartlink } from "@/components/ads/AdsterraSmartlink";
import { AdsterraSocialBar } from "@/components/ads/AdsterraSocialBar";
import { ArticleCard } from "@/components/blog/ArticleCard";
import {
  ArticleContentRenderer,
  extractArticleHeadings,
} from "@/components/blog/ArticleContentRenderer";
import { ToolIcon } from "@/components/icons/ToolIcon";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import {
  HttpStatusLookup,
  RestApiRequestBuilder,
} from "@/components/blog/InteractiveArticleWidgets";

interface ArticleTemplateProps {
  article: Article;
  relatedTools: ToolDefinition[];
  relatedArticles: Article[];
}

export function ArticleTemplate({
  article,
  relatedTools,
  relatedArticles,
}: ArticleTemplateProps) {
  const headings = extractArticleHeadings(article.content);
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: article.title, href: `/blog/${article.slug}` },
  ];

  const wordCount = article.content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*`|_\[\]()]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Article", "BlogPosting"],
    headline: article.title,
    description: article.seoDescription || article.excerpt,
    articleSection: article.category,
    inLanguage: "en-US",
    wordCount,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Person",
      name: article.authorName,
      jobTitle: article.authorRole,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
        width: 512,
        height: 512,
      },
    },
    image: `${siteConfig.url}/og-image.png`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${article.slug}`,
    },
    keywords: article.tags.join(", "),
  };

  const jsonLdGraph: Record<string, unknown>[] = [
    articleJsonLd,
    buildBreadcrumbJsonLd(breadcrumbItems),
  ];
  if (article.faqs && article.faqs.length > 0) {
    jsonLdGraph.push(buildFaqJsonLd(article.faqs));
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdGraph),
        }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <header className="border-b border-border pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Link
                href={`/blog?category=${encodeURIComponent(article.categorySlug)}`}
                className="rounded-full bg-accent px-3 py-1 font-semibold text-accent-foreground hover:opacity-90"
              >
                {article.category}
              </Link>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTimeMin} min read
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {article.title}
            </h1>

            <p className="mt-3 text-lg text-muted-foreground leading-relaxed">{article.excerpt}</p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <User className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {article.authorName} · {article.authorRole}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Published <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              </span>
              {article.updatedAt !== article.publishedAt && (
                <span>
                  Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                </span>
              )}
            </div>
          </header>

          {headings.length > 0 && (
            <nav
              aria-label="Table of contents"
              className="my-6 rounded-xl border border-border bg-secondary/50 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                In This Guide
              </p>
              <ul className="space-y-1.5 text-sm">
                {headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
                    <a
                      href={`#${h.id}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <AdSlot placement="header" />

          {article.slug === "what-is-rest-api" && <RestApiRequestBuilder />}
          {article.slug === "understanding-http-status-codes" && <HttpStatusLookup />}

          <ArticleContentRenderer content={article.content} />

          {article.faqs && article.faqs.length > 0 && (
            <section aria-labelledby="article-faq-heading" className="mt-10 border-t border-border pt-8">
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 id="article-faq-heading" className="font-display text-2xl font-bold text-foreground">
                  Frequently Asked Questions
                </h2>
              </div>
              <FaqAccordion items={article.faqs} />
            </section>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-6">
            <Tag className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?q=${encodeURIComponent(tag)}`}
                className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                #{tag}
              </Link>
            ))}
          </div>

          <AdSlot placement="end-of-content" />
          <AdsterraSmartlink />

          {relatedArticles.length > 0 && (
            <section aria-labelledby="related-articles-heading" className="mt-12">
              <h2 id="related-articles-heading" className="text-2xl font-bold text-foreground mb-5">
                Related Guides &amp; Tutorials
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedArticles.map((rel) => (
                  <ArticleCard key={rel.slug} article={rel} />
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-6">
          {relatedTools.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <Wrench className="h-4 w-4 text-primary" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-foreground">Try Related Tools</h2>
              </div>
              <div className="space-y-2.5">
                {relatedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="flex items-start gap-3 rounded-lg border border-border bg-secondary/40 p-3 hover:border-primary/40 hover:bg-accent/40 transition-colors"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                      <ToolIcon name={tool.iconName} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">{tool.name}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {tool.shortDescription}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="hidden lg:block sticky top-24">
            <AdSlot placement={wordCount >= 450 ? "sidebar" : "sidebar-short"} />
          </div>
        </aside>
      </div>
      <AdsterraPopunder />
      <AdsterraSocialBar />
    </div>
  );
}
