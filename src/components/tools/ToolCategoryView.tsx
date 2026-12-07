import Link from "next/link";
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
            {info.name}
          </h1>
          <p className="mt-3 text-base text-muted-foreground leading-relaxed">
            {info.longDescription}
          </p>
        </header>
      </div>

      <ToolSearchDirectory
        tools={categoryTools}
        initialCategory={category}
        showCategoryTabs={false}
        showRecentTools={false}
      />

      <section className="rounded-xl border border-border bg-secondary/50 p-6">
        <h2 className="text-lg font-semibold text-foreground">Explore Other Categories</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {otherCategories.map((catId) => {
            const c = TOOL_CATEGORIES[catId];
            return (
              <Link
                key={c.id}
                href={c.href}
                className="rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-colors"
              >
                <p className="font-semibold text-foreground">{c.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <AdSlot placement="end-of-content" />
    </div>
  );
}
