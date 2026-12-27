import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Layers, Wrench } from "lucide-react";
import { TUTORIAL_TRACKS } from "@/data/articles";
import { getAllArticles, getAllToolsWithOverrides } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AdSlot } from "@/components/ads/AdSlot";
import { AdsterraPopunder } from "@/components/ads/AdsterraPopunder";
import { AdsterraSocialBar } from "@/components/ads/AdsterraSocialBar";

export const metadata = buildMetadata({
  title: "Developer Tutorials & Learning Tracks",
  description:
    "Structured step-by-step developer tutorials covering JSON, REST APIs, HTML/CSS/JavaScript fundamentals, Git, SQL, security, and web performance.",
  path: "/tutorials",
});

export default async function TutorialsPage() {
  const [articles, tools] = await Promise.all([
    getAllArticles(),
    getAllToolsWithOverrides(),
  ]);

  const articleMap = new Map(articles.map((a) => [a.slug, a]));
  const toolMap = new Map(tools.map((t) => [t.slug, t]));

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Tutorials", href: "/tutorials" },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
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
              Hands-On Curriculum · 3 Tracks
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Developer Tutorials &amp; Learning Tracks
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Follow curated learning paths that pair foundational software engineering concepts
              with interactive browser utilities so you can test every concept hands-on.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <AdSlot placement="header" />

        <div className="space-y-8">
          {TUTORIAL_TRACKS.map((track, idx) => (
            <section
              key={track.id}
              id={track.id}
              aria-labelledby={`${track.id}-title`}
              className="dtq-border-beam scroll-mt-24 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Track 0{idx + 1} · {track.level}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {track.estimatedTime}
                    </span>
                  </div>
                  <h2
                    id={`${track.id}-title`}
                    className="mt-2.5 font-display text-2xl font-bold text-foreground"
                  >
                    {track.title}
                  </h2>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {track.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-3 lg:col-span-2">
                  <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
                    Step-by-Step Guides
                  </h3>
                  <ol className="space-y-2.5">
                    {track.articleSlugs.map((slug, stepIdx) => {
                      const article = articleMap.get(slug);
                      if (!article) return null;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/blog/${article.slug}`}
                            className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-secondary/50 p-3.5 transition-all hover:border-primary/40 hover:bg-accent/40"
                          >
                            <div className="flex min-w-0 items-start gap-3">
                              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary font-mono text-xs font-bold text-primary-foreground">
                                {stepIdx + 1}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                                  {article.title}
                                </p>
                                <p className="line-clamp-1 text-xs text-muted-foreground">
                                  {article.excerpt}
                                </p>
                              </div>
                            </div>
                            <span className="shrink-0 font-mono text-xs font-medium text-primary">
                              {article.readingTimeMin}m →
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="space-y-3">
                  <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    <Wrench className="h-4 w-4 text-primary" aria-hidden="true" />
                    Companion Tools
                  </h3>
                  <div className="space-y-2.5">
                    {track.toolSlugs.map((tSlug) => {
                      const tool = toolMap.get(tSlug);
                      if (!tool) return null;
                      return (
                        <Link
                          key={tSlug}
                          href={`/tools/${tool.slug}`}
                          className="group flex items-center justify-between rounded-xl border border-border bg-secondary/40 p-3.5 transition-all hover:border-primary/40 hover:bg-card"
                        >
                          <div>
                            <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                              {tool.name}
                            </p>
                            <p className="font-mono text-[11px] text-muted-foreground">
                              {tool.categoryLabel}
                            </p>
                          </div>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <AdSlot placement="end-of-content" />
      </div>

      <AdsterraPopunder />
      <AdsterraSocialBar />
    </div>
  );
}
