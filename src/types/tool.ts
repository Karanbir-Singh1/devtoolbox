export type ToolCategory = "developer" | "text" | "productivity";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolSampleExample {
  title: string;
  inputLabel: string;
  input: string;
  outputLabel: string;
  output: string;
  notes?: string;
}

export interface ToolGuideContent {
  whatIs: string;
  keyFeatures: string[];
  useCases: string[];
  commonMistakes: string[];
  limitationsAndSecurity: string[];
  sampleExample: ToolSampleExample;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  seoTitle?: string;
  shortDescription: string;
  description: string;
  seoDescription?: string;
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
  guide?: ToolGuideContent;
}

export interface ToolCategoryInfo {
  id: ToolCategory;
  name: string;
  slug: string;
  href: string;
  description: string;
  longDescription: string;
}
