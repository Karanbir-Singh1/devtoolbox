import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TOOL_CATEGORIES } from "@/data/tools";
import type { ToolCategory, ToolDefinition } from "@/types/tool";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ToolSearchDirectory } from "@/components/tools/ToolSearchDirectory";
import { AdSlot } from "@/components/ads/AdSlot";

interface ToolCategoryViewProps {
  category: ToolCategory;
  tools: ToolDefinition[];
}

export function ToolCategoryView({ category, tools }: ToolCategoryViewProps) {
  const info = TOOL_CATEGORIES[category];
  const categoryTools = tools.filter((t) => t.category === category);
  const otherCategories = (Object.keys(TOOL_CATEGORIES) as ToolCategory[]).filter(
    (c) => c !== category
  );

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools" },
    { name: info.name, href: info.href },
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
              Category Workspace · {categoryTools.length} Utilities
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {info.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {info.longDescription}
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <AdSlot placement="header" />

        <ToolSearchDirectory
          tools={categoryTools}
          initialCategory={category}
          showCategoryTabs={false}
          showRecentTools={false}
        />

        <section className="rounded-2xl border border-border bg-secondary/50 p-6">
          <h2 className="font-display text-lg font-bold text-foreground">
            Explore Other Categories
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherCategories.map((catId) => {
              const c = TOOL_CATEGORIES[catId];
              return (
                <Link
                  key={c.id}
                  href={c.href}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-card-hover"
                >
                  <div>
                    <p className="font-display font-bold text-foreground group-hover:text-primary transition-colors">
                      {c.name}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        <AdSlot placement="end-of-content" />
      </div>
    </div>
  );
}
