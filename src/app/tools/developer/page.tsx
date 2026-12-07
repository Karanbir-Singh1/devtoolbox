import { TOOL_CATEGORIES } from "@/data/tools";
import { getAllToolsWithOverrides } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { ToolCategoryView } from "@/components/tools/ToolCategoryView";

export const metadata = buildMetadata({
  title: `${TOOL_CATEGORIES.developer.name} — Free Browser Utilities`,
  description: TOOL_CATEGORIES.developer.description,
  path: "/tools/developer",
});

export default async function DeveloperToolsPage() {
  const tools = await getAllToolsWithOverrides();
  return <ToolCategoryView category="developer" tools={tools} />;
}
