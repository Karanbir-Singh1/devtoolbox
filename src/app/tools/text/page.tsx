import { TOOL_CATEGORIES } from "@/data/tools";
import { getAllToolsWithOverrides } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { ToolCategoryView } from "@/components/tools/ToolCategoryView";

export const metadata = buildMetadata({
  title: `${TOOL_CATEGORIES.text.name} — Free Online Writing & Text Tools`,
  description: TOOL_CATEGORIES.text.description,
  path: "/tools/text",
});

export default async function TextToolsPage() {
  const tools = await getAllToolsWithOverrides();
  return <ToolCategoryView category="text" tools={tools} />;
}
