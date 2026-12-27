import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/data/articles";
import { getAllArticles, getAllToolsWithOverrides, getArticleBySlugMerged } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { ArticleTemplate } from "@/components/blog/ArticleTemplate";

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlugMerged(slug);
  if (!article) {
    return buildMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    path: `/blog/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: [article.authorName],
    tags: article.tags,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles, allTools] = await Promise.all([
    getArticleBySlugMerged(slug),
    getAllArticles(),
    getAllToolsWithOverrides(),
  ]);

  if (!article) {
    notFound();
  }

  const toolMap = new Map(allTools.map((t) => [t.slug, t]));
  const relatedTools = article.relatedToolSlugs
    .map((slug) => toolMap.get(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const articleMap = new Map(allArticles.map((a) => [a.slug, a]));
  let relatedArticles = article.relatedArticleSlugs
    .map((slug) => articleMap.get(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  if (relatedArticles.length === 0) {
    relatedArticles = allArticles
      .filter((a) => a.slug !== article.slug && a.categorySlug === article.categorySlug)
      .slice(0, 3);
  }

  return (
    <ArticleTemplate
      article={article}
      relatedTools={relatedTools}
      relatedArticles={relatedArticles}
    />
  );
}
