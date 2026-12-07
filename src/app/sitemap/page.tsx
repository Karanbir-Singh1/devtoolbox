import Link from "next/link";
import { TOOL_CATEGORIES } from "@/data/tools";
import { TUTORIAL_TRACKS } from "@/data/articles";
import { getAllArticles, getAllToolsWithOverrides } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildMetadata({
  title: "HTML Sitemap",
  description:
    "Complete directory of all DevToolBox pages, developer tools, text utilities, productivity calculators, tutorials, blog guides, and legal pages.",
  path: "/sitemap",
});

export default async function HtmlSitemapPage() {
  const [tools, articles] = await Promise.all([
    getAllToolsWithOverrides(),
    getAllArticles(),
  ]);

  const devTools = tools.filter((t) => t.category === "developer");
  const textTools = tools.filter((t) => t.category === "text");
  const prodTools = tools.filter((t) => t.category === "productivity");

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "HTML Sitemap", href: "/sitemap" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          DevToolBox HTML Sitemap
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          Browse every tool, category, tutorial, article, and informational page on DevToolBox.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <section className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="text-lg font-bold text-foreground mb-3">Main Pages</h2>
          <ul className="space-y-2 text-sm text-primary">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/tools" className="hover:underline">All Tools</Link></li>
            <li><Link href="/tools/developer" className="hover:underline">{TOOL_CATEGORIES.developer.name}</Link></li>
            <li><Link href="/tools/text" className="hover:underline">{TOOL_CATEGORIES.text.name}</Link></li>
            <li><Link href="/tools/productivity" className="hover:underline">{TOOL_CATEGORIES.productivity.name}</Link></li>
            <li><Link href="/tutorials" className="hover:underline">Tutorials &amp; Learning Tracks</Link></li>
            <li><Link href="/blog" className="hover:underline">Engineering Blog</Link></li>
            <li><Link href="/about" className="hover:underline">About Us</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="text-lg font-bold text-foreground mb-3">Developer Tools ({devTools.length})</h2>
          <ul className="space-y-2 text-sm text-primary">
            {devTools.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="hover:underline">{t.name}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="text-lg font-bold text-foreground mb-3">Text Utilities ({textTools.length})</h2>
          <ul className="space-y-2 text-sm text-primary">
            {textTools.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="hover:underline">{t.name}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="text-lg font-bold text-foreground mb-3">Productivity Tools ({prodTools.length})</h2>
          <ul className="space-y-2 text-sm text-primary">
            {prodTools.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="hover:underline">{t.name}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="text-lg font-bold text-foreground mb-3">Tutorial Tracks ({TUTORIAL_TRACKS.length})</h2>
          <ul className="space-y-2 text-sm text-primary">
            {TUTORIAL_TRACKS.map((tr) => (
              <li key={tr.id}>
                <Link href={`/tutorials#${tr.id}`} className="hover:underline">{tr.title}</Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-6 text-lg font-bold text-foreground mb-3">Legal &amp; Policies</h2>
          <ul className="space-y-2 text-sm text-primary">
            <li><Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/cookie-policy" className="hover:underline">Cookie Policy</Link></li>
            <li><Link href="/terms" className="hover:underline">Terms &amp; Conditions</Link></li>
            <li><Link href="/disclaimer" className="hover:underline">Disclaimer</Link></li>
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="text-lg font-bold text-foreground mb-3">Blog Articles ({articles.length})</h2>
          <ul className="space-y-2 text-sm text-primary">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`} className="hover:underline">{a.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
