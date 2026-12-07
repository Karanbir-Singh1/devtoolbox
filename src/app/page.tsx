import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  FileText,
  Gauge,
  HelpCircle,
  Lock,
  Sparkles,
  Wrench,
} from "lucide-react";
import { TOOL_CATEGORIES } from "@/data/tools";
import { TUTORIAL_TRACKS } from "@/data/articles";
import { getAllArticles, getAllToolsWithOverrides } from "@/lib/content-service";
import { siteConfig } from "@/lib/config";
import { buildFaqJsonLd, buildMetadata, buildWebSiteJsonLd } from "@/lib/seo";
import { HeroSearchBar } from "@/components/home/HeroSearchBar";
import { ToolCard } from "@/components/tools/ToolCard";
import { RecentlyUsedTools } from "@/components/tools/RecentlyUsedTools";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

const HOME_FAQS = [
  {
    question: "Are all DevToolBox utilities really free to use?",
    answer:
      "Yes. All 22 developer, text, and productivity tools plus all tutorials and engineering guides are completely free with no paywalls or sign-up gates.",
  },
  {
    question: "Does DevToolBox upload or store the text I paste into tools?",
    answer:
      "No. Formatting, encoding, minifying, password generation, QR creation, and calculations happen locally inside your browser tab. Your tool inputs are never sent to or stored on our servers.",
  },
  {
    question: "How are passwords and UUIDs generated securely?",
    answer:
      "Our Password Generator and UUID Generator use your browser's Web Crypto API (crypto.getRandomValues and crypto.randomUUID) for cryptographic randomness.",
  },
  {
    question: "Can I use DevToolBox on mobile devices and in dark mode?",
    answer:
      "Yes. Every tool, article, and category page is responsive for phones, tablets, and desktops and includes a light/dark theme toggle in the header.",
  },
];

export default async function HomePage() {
  const [tools, articles] = await Promise.all([
    getAllToolsWithOverrides(),
    getAllArticles(),
  ]);

  const popularTools = tools.filter((t) => t.popular).slice(0, 6);
  const recentTools = tools.filter((t) => t.recentlyAdded);
  const devTools = tools.filter((t) => t.category === "developer").slice(0, 4);
  const textTools = tools.filter((t) => t.category === "text").slice(0, 4);
  const productivityTools = tools.filter((t) => t.category === "productivity").slice(0, 4);
  const latestArticles = articles.slice(0, 6);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([buildWebSiteJsonLd(), buildFaqJsonLd(HOME_FAQS)]),
        }}
      />

      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-accent/60 via-background to-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-accent px-3.5 py-1 text-xs font-semibold text-accent-foreground">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            22 Browser-Side Tools &amp; 20 Original Engineering Guides
          </span>

          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Free Online Tools for Developers and Everyday Productivity.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            Format JSON, encode Base64, generate QR codes and secure passwords, count words, and
            learn core web engineering concepts—fast, private, and free right in your browser.
          </p>

          <div className="mt-8">
            <HeroSearchBar />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Browse All 22 Tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tutorials"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-5 py-2.5 font-semibold text-foreground hover:bg-muted transition-colors"
            >
              <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
              Explore Tutorials
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-16">
        <AdSlot placement="header" />

        {/* Consent-aware Recently Used Tools */}
        <RecentlyUsedTools />

        {/* Popular Tools */}
        <section aria-labelledby="popular-tools-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 id="popular-tools-heading" className="text-2xl font-bold text-foreground">
                Popular Tools
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Most-used developer, text, and productivity utilities for everyday workflows.
              </p>
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              View all tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Three Category Previews */}
        <section aria-labelledby="categories-heading" className="space-y-12">
          <div className="border-b border-border pb-4">
            <h2 id="categories-heading" className="text-2xl font-bold text-foreground">
              Explore Tools by Category
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Organized into focused workspaces for software engineers, writers, and daily tasks.
            </p>
          </div>

          {/* Developer Tools */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {TOOL_CATEGORIES.developer.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {TOOL_CATEGORIES.developer.description}
                  </p>
                </div>
              </div>
              <Link
                href="/tools/developer"
                className="shrink-0 text-xs font-semibold text-primary hover:underline underline-offset-4"
              >
                All Developer Tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {devTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>

          {/* Text Utilities */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {TOOL_CATEGORIES.text.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {TOOL_CATEGORIES.text.description}
                  </p>
                </div>
              </div>
              <Link
                href="/tools/text"
                className="shrink-0 text-xs font-semibold text-primary hover:underline underline-offset-4"
              >
                All Text Utilities →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {textTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>

          {/* Productivity Tools */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {TOOL_CATEGORIES.productivity.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {TOOL_CATEGORIES.productivity.description}
                  </p>
                </div>
              </div>
              <Link
                href="/tools/productivity"
                className="shrink-0 text-xs font-semibold text-primary hover:underline underline-offset-4"
              >
                All Productivity Tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {productivityTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        {/* Recently Added Tools */}
        {recentTools.length > 0 && (
          <section aria-labelledby="recent-added-heading">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <h2 id="recent-added-heading" className="text-2xl font-bold text-foreground">
                  Recently Added Tools
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Newly shipped utilities added to the DevToolBox suite.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recentTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* Featured Tutorials */}
        <section aria-labelledby="featured-tutorials-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 id="featured-tutorials-heading" className="text-2xl font-bold text-foreground">
                Featured Learning Tracks &amp; Tutorials
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Structured step-by-step guides pairing core concepts with hands-on browser tools.
              </p>
            </div>
            <Link
              href="/tutorials"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              All tutorials <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TUTORIAL_TRACKS.map((track) => (
              <div
                key={track.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-accent px-2.5 py-0.5 font-semibold text-accent-foreground">
                      {track.level}
                    </span>
                    <span className="text-muted-foreground">{track.estimatedTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{track.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {track.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {track.articleSlugs.length} guides · {track.toolSlugs.length} tools
                  </span>
                  <Link
                    href={`/tutorials#${track.id}`}
                    className="font-semibold text-primary hover:underline underline-offset-4"
                  >
                    Start track →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Latest Blog Articles */}
        <section aria-labelledby="latest-articles-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 id="latest-articles-heading" className="text-2xl font-bold text-foreground">
                Latest Engineering Guides &amp; Articles
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                In-depth tutorials on JSON, APIs, web performance, SQL, Git, and digital security.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Read all {articles.length} articles{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>

        {/* Why Choose DevToolBox */}
        <section
          aria-labelledby="why-devtoolbox-heading"
          className="rounded-2xl border border-border bg-secondary/50 p-6 sm:p-10"
        >
          <div className="max-w-2xl">
            <h2 id="why-devtoolbox-heading" className="text-2xl font-bold text-foreground">
              Why Developers and Writers Choose DevToolBox
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Built for speed, transparency, and practical everyday utility—without noisy popups or
              unnecessary data collection.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-5">
              <Lock className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-foreground">
                Browser-Side Privacy
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                Tool inputs stay inside your browser tab. Sensitive JSON payloads, passwords, and
                drafts are never uploaded or logged on our backend.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <Gauge className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-foreground">
                Instant, Zero-Clutter UX
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                Clean interfaces with example inputs, keyboard-accessible controls, light/dark modes,
                and instant copy or file download buttons.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <Cpu className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-foreground">
                Tools + Real Documentation
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                Every utility connects directly to original tutorials and practical explanations so
                you understand how the underlying standards work.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="home-faq-heading" className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="home-faq-heading" className="text-2xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-border bg-card p-5 shadow-card"
              >
                <summary className="cursor-pointer list-none font-semibold text-foreground flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-primary text-lg leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Newsletter Section: rendered ONLY if a genuine email service is configured */}
        {siteConfig.newsletterConfigured && <NewsletterSection />}

        <AdSlot placement="end-of-content" />
      </div>
    </div>
  );
}
