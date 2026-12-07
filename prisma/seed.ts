import { PrismaClient } from "@prisma/client";
import { ARTICLE_CATEGORIES, ARTICLES } from "../src/data/articles";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding DevToolBox PostgreSQL database...");

  const categoryIdBySlug = new Map<string, string>();
  for (const cat of ARTICLE_CATEGORIES) {
    const upserted = await prisma.articleCategory.upsert({
      where: { slug: cat.slug },
      create: {
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
      },
      update: {
        name: cat.name,
        description: cat.description,
      },
    });
    categoryIdBySlug.set(cat.slug, upserted.id);
  }

  for (const article of ARTICLES) {
    const categoryId = categoryIdBySlug.get(article.categorySlug);
    if (!categoryId) continue;

    await prisma.article.upsert({
      where: { slug: article.slug },
      create: {
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        tags: article.tags,
        authorName: article.authorName,
        authorRole: article.authorRole,
        readingTimeMin: article.readingTimeMin,
        published: true,
        featured: Boolean(article.featured),
        relatedTools: article.relatedToolSlugs,
        publishedAt: new Date(article.publishedAt),
        categoryId,
      },
      update: {
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        tags: article.tags,
        readingTimeMin: article.readingTimeMin,
        relatedTools: article.relatedToolSlugs,
        categoryId,
      },
    });
  }

  console.log(`Seeded ${ARTICLE_CATEGORIES.length} categories and ${ARTICLES.length} articles.`);
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
