import type { MetadataRoute } from "next";
import { getSitemapBaseUrl } from "@/lib/config";
import { getAllArticles, getAllToolsWithOverrides } from "@/lib/content-service";

function toValidDate(value: string | undefined, fallback: Date): Date {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

function buildSitemapUrl(baseUrl: string, path: string): string {
  if (path === "/" || path === "") {
    return `${baseUrl}/`;
  }
  const cleanPath = path.replace(/^\/+|\/+$/g, "");
  return `${baseUrl}/${cleanPath}`;
}

const STATIC_LAST_MODIFIED = new Date("2026-12-16T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSitemapBaseUrl();
  const fallbackDate = STATIC_LAST_MODIFIED;

  const [tools, articles] = await Promise.all([
    getAllToolsWithOverrides(),
    getAllArticles(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: buildSitemapUrl(baseUrl, "/"), lastModified: fallbackDate, changeFrequency: "weekly", priority: 1.0 },
    { url: buildSitemapUrl(baseUrl, "/tools"), lastModified: fallbackDate, changeFrequency: "weekly", priority: 0.9 },
    { url: buildSitemapUrl(baseUrl, "/tools/developer"), lastModified: fallbackDate, changeFrequency: "weekly", priority: 0.85 },
    { url: buildSitemapUrl(baseUrl, "/tools/text"), lastModified: fallbackDate, changeFrequency: "weekly", priority: 0.85 },
    { url: buildSitemapUrl(baseUrl, "/tools/productivity"), lastModified: fallbackDate, changeFrequency: "weekly", priority: 0.85 },
    { url: buildSitemapUrl(baseUrl, "/tutorials"), lastModified: fallbackDate, changeFrequency: "weekly", priority: 0.85 },
    { url: buildSitemapUrl(baseUrl, "/blog"), lastModified: fallbackDate, changeFrequency: "daily", priority: 0.9 },
    { url: buildSitemapUrl(baseUrl, "/about"), lastModified: fallbackDate, changeFrequency: "monthly", priority: 0.5 },
    { url: buildSitemapUrl(baseUrl, "/contact"), lastModified: fallbackDate, changeFrequency: "monthly", priority: 0.5 },
    { url: buildSitemapUrl(baseUrl, "/privacy-policy"), lastModified: fallbackDate, changeFrequency: "monthly", priority: 0.4 },
    { url: buildSitemapUrl(baseUrl, "/cookie-policy"), lastModified: fallbackDate, changeFrequency: "monthly", priority: 0.4 },
    { url: buildSitemapUrl(baseUrl, "/terms"), lastModified: fallbackDate, changeFrequency: "monthly", priority: 0.4 },
    { url: buildSitemapUrl(baseUrl, "/disclaimer"), lastModified: fallbackDate, changeFrequency: "monthly", priority: 0.4 },
    { url: buildSitemapUrl(baseUrl, "/sitemap"), lastModified: fallbackDate, changeFrequency: "weekly", priority: 0.4 },
  ];

  const toolRoutes: MetadataRoute.Sitemap = tools
    .filter((tool) => Boolean(tool.slug?.trim()))
    .map((tool) => ({
      url: buildSitemapUrl(baseUrl, `/tools/${encodeURIComponent(tool.slug.trim())}`),
      lastModified: fallbackDate,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  const articleRoutes: MetadataRoute.Sitemap = articles
    .filter((article) => Boolean(article.slug?.trim()))
    .map((article) => ({
      url: buildSitemapUrl(baseUrl, `/blog/${encodeURIComponent(article.slug.trim())}`),
      lastModified: toValidDate(article.updatedAt || article.publishedAt, fallbackDate),
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  // Deduplicate by URL while preserving order
  const uniqueEntries = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of [...staticRoutes, ...toolRoutes, ...articleRoutes]) {
    if (!uniqueEntries.has(entry.url)) {
      uniqueEntries.set(entry.url, entry);
    }
  }

  return Array.from(uniqueEntries.values());
}
