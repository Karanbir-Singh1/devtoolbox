import { TOOL_CATEGORIES } from "@/data/tools";
import { getAllToolsWithOverrides } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { ToolCategoryView } from "@/components/tools/ToolCategoryView";

export const metadata = buildMetadata({
  title: `${TOOL_CATEGORIES.productivity.name} — QR, Password & Calculators`,
  description: TOOL_CATEGORIES.productivity.description,
  path: "/tools/productivity",
});

export default async function ProductivityToolsPage() {
  const tools = await getAllToolsWithOverrides();
  return <ToolCategoryView category="productivity" tools={tools} />;
}
