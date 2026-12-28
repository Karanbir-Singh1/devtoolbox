import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  Code2,
  FileCheck2,
  HelpCircle,
  Info,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { TOOLS, TOOL_CATEGORIES, getRelatedTools, getToolBySlug, getToolGuide } from "@/data/tools";
import { getArticlesForTool } from "@/data/articles";
import { getAllToolsWithOverrides } from "@/lib/content-service";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildMetadata,
  buildWebApplicationJsonLd,
} from "@/lib/seo";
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
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return buildMetadata({
      title: "Tool Not Found",
      description: "The requested tool could not be found.",
      path: `/tools/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: tool.seoTitle || `${tool.name} — Free Online ${tool.categoryLabel}`,
    description: tool.seoDescription || tool.description,
    path: `/tools/${tool.slug}`,
  });
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allTools = await getAllToolsWithOverrides();
  const tool = allTools.find((t) => t.slug === slug);
  if (!tool) {
    notFound();
  }

  const categoryInfo = TOOL_CATEGORIES[tool.category];
  const guide = tool.guide ?? getToolGuide(tool.slug);
  const relatedTools = getRelatedTools(tool);
  const relatedArticles = getArticlesForTool(tool.slug, tool.relatedArticleSlugs);

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools" },
    { name: categoryInfo.name, href: categoryInfo.href },
    { name: tool.name, href: `/tools/${tool.slug}` },
  ];

  const webAppJsonLd = buildWebApplicationJsonLd({
    name: tool.name,
    description: tool.seoDescription || tool.description,
    slug: tool.slug,
    category: tool.category,
    keywords: tool.keywords,
  });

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

        {/* Responsive Leaderboard (728x90 desktop / 320x50 mobile) cleanly below the tool interface */}
        <div className="mt-8">
          <AdSlot placement="header" />
        </div>

        {/* Educational Documentation & Instructions */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section
            aria-labelledby="about-tool-heading"
            className="rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 id="about-tool-heading" className="font-display text-lg font-bold text-foreground">
                What Is {tool.name} &amp; What Does It Do?
              </h2>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {guide?.whatIs && <p className="text-foreground/90">{guide.whatIs}</p>}
              {tool.explanation.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="how-to-use-heading"
            className="rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 id="how-to-use-heading" className="font-display text-lg font-bold text-foreground">
                How to Use {tool.name} (Step-by-Step)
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
        </div>

        {/* Practical Input & Output Example */}
        {guide?.sampleExample && (
          <section
            aria-labelledby="sample-example-heading"
            className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-card"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10 text-violet-500">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2
                  id="sample-example-heading"
                  className="font-display text-lg font-bold text-foreground"
                >
                  Practical Example: {guide.sampleExample.title}
                </h2>
              </div>
              <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                Input &amp; Output Reference
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="overflow-hidden rounded-xl border border-border bg-secondary/40">
                <div className="border-b border-border bg-secondary/70 px-3.5 py-2 font-mono text-xs font-semibold text-foreground">
                  {guide.sampleExample.inputLabel}
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
                  <code>{guide.sampleExample.input}</code>
                </pre>
              </div>
              <div className="overflow-hidden rounded-xl border border-border bg-secondary/40">
                <div className="border-b border-border bg-secondary/70 px-3.5 py-2 font-mono text-xs font-semibold text-primary">
                  {guide.sampleExample.outputLabel}
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
                  <code>{guide.sampleExample.output}</code>
                </pre>
              </div>
            </div>

            {guide.sampleExample.notes && (
              <p className="mt-4 rounded-xl border border-border bg-secondary/40 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                <strong className="font-semibold text-foreground">Implementation note: </strong>
                {guide.sampleExample.notes}
              </p>
            )}
          </section>
        )}

        {/* Important Features & Real-World Developer Use Cases */}
        {guide && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section
              aria-labelledby="key-features-heading"
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2
                  id="key-features-heading"
                  className="font-display text-lg font-bold text-foreground"
                >
                  Important Features
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {guide.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <Zap className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="use-cases-heading"
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2
                  id="use-cases-heading"
                  className="font-display text-lg font-bold text-foreground"
                >
                  Real-World Developer Use Cases
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {guide.useCases.map((useCase, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <FileCheck2
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {/* Common Mistakes & Limitations / Security Considerations */}
        {guide && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section
              aria-labelledby="common-mistakes-heading"
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                  <Info className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2
                  id="common-mistakes-heading"
                  className="font-display text-lg font-bold text-foreground"
                >
                  Common Mistakes to Avoid
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {guide.commonMistakes.map((mistake, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                      aria-hidden="true"
                    />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="security-limitations-heading"
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2
                  id="security-limitations-heading"
                  className="font-display text-lg font-bold text-foreground"
                >
                  Limitations &amp; Security Considerations
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {guide.limitationsAndSecurity.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-cyan-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {/* Rectangle Banner (300x250) within educational content, before FAQs */}
        <div className="my-10">
          <AdSlot placement="in-content" />
        </div>

        {/* Tool-specific FAQs */}
        <section aria-labelledby="tool-faq-heading" className="mt-10">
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
