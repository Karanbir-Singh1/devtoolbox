export type ToolCategory = "developer" | "text" | "productivity";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: ToolCategory;
  categoryLabel: string;
  iconName: string;
  keywords: string[];
  popular?: boolean;
  recentlyAdded?: boolean;
  supportsDownload?: boolean;
  exampleInput: string;
  instructions: string[];
  explanation: string[];
  faqs: ToolFaq[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}

export interface ToolCategoryInfo {
  id: ToolCategory;
  name: string;
  slug: string;
  href: string;
  description: string;
  longDescription: string;
}
