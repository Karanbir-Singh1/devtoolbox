export interface ArticleFaqItem {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  seoTitle?: string;
  excerpt: string;
  seoDescription?: string;
  category: string;
  categorySlug: string;
  tags: string[];
  authorName: string;
  authorRole: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMin: number;
  featured?: boolean;
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
  faqs?: ArticleFaqItem[];
  content: string;
}

export interface TutorialTrack {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Practical Guide";
  description: string;
  estimatedTime: string;
  articleSlugs: string[];
  toolSlugs: string[];
}
