import type { Article, TutorialTrack } from "@/types/article";
import { PART1_DATA_FORMAT_ARTICLES } from "./part1-data-formats";
import { PART2_WEB_ENGINEERING_ARTICLES } from "./part2-web-engineering";
import { PART3_TOOLING_PRODUCTIVITY_ARTICLES } from "./part3-tooling-productivity";

export function estimateReadingTimeMin(markdown: string): number {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[a-zA-Z0-9_-]*/g, " "))
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*`|_-]+/g, " ")
    .trim();
  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0;
  return Math.max(1, Math.ceil(words / 225));
}

export const ARTICLES: Article[] = [
  ...PART1_DATA_FORMAT_ARTICLES,
  ...PART2_WEB_ENGINEERING_ARTICLES,
  ...PART3_TOOLING_PRODUCTIVITY_ARTICLES,
]
  .map((article) => ({
    ...article,
    readingTimeMin: estimateReadingTimeMin(article.content),
  }))
  .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

export interface ArticleCategoryMeta {
  slug: string;
  name: string;
  description: string;
}

export const ARTICLE_CATEGORIES: ArticleCategoryMeta[] = [
  {
    slug: "data-formats-apis",
    name: "Data Formats & APIs",
    description:
      "Deep dives into JSON, Base64, URL encoding, REST architecture, and payload validation.",
  },
  {
    slug: "web-engineering",
    name: "Web Engineering",
    description:
      "Core guides covering HTML, CSS, JavaScript, HTTP status codes, SQL, and web performance.",
  },
  {
    slug: "developer-craft-productivity",
    name: "Developer Craft & Productivity",
    description:
      "Practical engineering workflows, Git fundamentals, debugging habits, and everyday tools.",
  },
  {
    slug: "productivity-security",
    name: "Productivity & Security",
    description:
      "Guides on cryptographic password hygiene, QR codes, and safe everyday digital workflows.",
  },
];

export const TUTORIAL_TRACKS: TutorialTrack[] = [
  {
    id: "json-and-apis-track",
    title: "Mastering JSON, Encoding & REST APIs",
    level: "Beginner",
    estimatedTime: "35 min",
    description:
      "Go from understanding raw JSON syntax to formatting, validating, percent-encoding URLs, and reading REST API responses with confidence.",
    articleSlugs: [
      "what-is-json-and-how-does-it-work",
      "how-to-format-json-online",
      "how-to-validate-json-data",
      "how-apis-work",
      "what-is-rest-api",
    ],
    toolSlugs: [
      "json-formatter",
      "json-validator",
      "json-schema-validator",
      "url-encoder-decoder",
      "base64-encoder-decoder",
      "xml-formatter",
    ],
  },
  {
    id: "web-foundations-track",
    title: "Modern Web Development Foundations",
    level: "Beginner",
    estimatedTime: "45 min",
    description:
      "Learn how HTML, CSS, JavaScript, HTTP status codes, and Core Web Vitals come together to power fast, accessible websites.",
    articleSlugs: [
      "introduction-to-web-development",
      "html-vs-css-vs-javascript",
      "javascript-fundamentals",
      "understanding-http-status-codes",
      "how-to-improve-website-performance",
    ],
    toolSlugs: [
      "html-formatter",
      "css-minifier",
      "javascript-minifier",
      "markdown-previewer",
      "lorem-ipsum-generator",
    ],
  },
  {
    id: "engineering-workflow-track",
    title: "Developer Security, Git & Daily Productivity",
    level: "Practical Guide",
    estimatedTime: "30 min",
    description:
      "Build clean engineering habits with Git, SQL fundamentals, strong password hygiene, QR workflows, and everyday text automation.",
    articleSlugs: [
      "useful-developer-tools-for-beginners",
      "introduction-to-git-and-github",
      "introduction-to-sql",
      "how-to-generate-secure-passwords",
      "how-to-create-a-qr-code",
      "programming-productivity-tips",
    ],
    toolSlugs: [
      "password-generator",
      "uuid-generator",
      "qr-code-generator",
      "percentage-calculator",
      "cron-expression-generator",
      "duplicate-line-remover",
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: Article): Article[] {
  return article.relatedArticleSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is Article => Boolean(a));
}

export function getArticlesForTool(toolSlug: string, relatedSlugs: string[] = []): Article[] {
  const matched = new Map<string, Article>();
  for (const slug of relatedSlugs) {
    const found = getArticleBySlug(slug);
    if (found) matched.set(found.slug, found);
  }
  for (const article of ARTICLES) {
    if (article.relatedToolSlugs.includes(toolSlug)) {
      matched.set(article.slug, article);
    }
  }
  return Array.from(matched.values()).slice(0, 4);
}
