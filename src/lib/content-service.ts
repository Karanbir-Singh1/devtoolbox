import { getPrisma } from "@/lib/prisma";
import { TOOLS } from "@/data/tools";
import { ARTICLES, ARTICLE_CATEGORIES } from "@/data/articles";
import type { ToolDefinition } from "@/types/tool";
import type { Article } from "@/types/article";

export async function getAllToolsWithOverrides(): Promise<ToolDefinition[]> {
  const prisma = getPrisma();
  if (!prisma) return TOOLS;

  try {
    const overrides = await prisma.toolOverride.findMany();
    if (overrides.length === 0) return TOOLS;

    const map = new Map(overrides.map((o) => [o.slug, o]));
    return TOOLS.map((tool) => {
      const ov = map.get(tool.slug);
      if (!ov) return tool;
      return {
        ...tool,
        description: ov.description || tool.description,
        popular: ov.popular,
      };
    });
  } catch {
    return TOOLS;
  }
}

export async function getAllArticles(): Promise<Article[]> {
  const prisma = getPrisma();
  if (!prisma) return ARTICLES;

  try {
    const dbArticles = await prisma.article.findMany({
      where: { published: true },
      include: { category: true },
      orderBy: { publishedAt: "desc" },
    });

    if (dbArticles.length === 0) return ARTICLES;

    const dbMapped: Article[] = dbArticles.map((a) => ({
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      category: a.category.name,
      categorySlug: a.category.slug,
      tags: a.tags,
      authorName: a.authorName,
      authorRole: a.authorRole,
      publishedAt: a.publishedAt.toISOString().slice(0, 10),
      updatedAt: a.updatedAt.toISOString().slice(0, 10),
      readingTimeMin: a.readingTimeMin,
      featured: a.featured,
      relatedToolSlugs: a.relatedTools,
      relatedArticleSlugs: [],
      content: a.content,
    }));

    const seen = new Set(dbMapped.map((a) => a.slug));
    const merged = [...dbMapped, ...ARTICLES.filter((a) => !seen.has(a.slug))];
    return merged.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  } catch {
    return ARTICLES;
  }
}

export async function getArticleBySlugMerged(slug: string): Promise<Article | undefined> {
  const all = await getAllArticles();
  return all.find((a) => a.slug === slug);
}

export async function getActiveAnnouncement(): Promise<{
  message: string;
  linkLabel: string | null;
  linkHref: string | null;
} | null> {
  const prisma = getPrisma();
  if (!prisma) return null;

  try {
    const announcement = await prisma.siteAnnouncement.findFirst({
      where: { active: true },
      orderBy: { updatedAt: "desc" },
    });
    if (!announcement) return null;
    return {
      message: announcement.message,
      linkLabel: announcement.linkLabel,
      linkHref: announcement.linkHref,
    };
  } catch {
    return null;
  }
}

export async function getAllArticleCategories() {
  const prisma = getPrisma();
  if (!prisma) return ARTICLE_CATEGORIES;

  try {
    const dbCats = await prisma.articleCategory.findMany({ orderBy: { name: "asc" } });
    if (dbCats.length === 0) return ARTICLE_CATEGORIES;
    const seen = new Set(dbCats.map((c) => c.slug));
    return [
      ...dbCats.map((c) => ({
        slug: c.slug,
        name: c.name,
        description: c.description || "",
      })),
      ...ARTICLE_CATEGORIES.filter((c) => !seen.has(c.slug)),
    ];
  } catch {
    return ARTICLE_CATEGORIES;
  }
}
