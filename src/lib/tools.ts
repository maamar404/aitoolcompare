import { tools } from "@/data/tools";
import type { Tool } from "@/types";

export function getAllTools(): Tool[] {
  return tools.filter((t) => t.is_published);
}

export function getToolBySlug(slug: string): Tool {
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) throw new Error(`Tool not found: "${slug}"`);
  return tool;
}

export function getToolsByProfession(professionSlug: string): Tool[] {
  return tools.filter(
    (t) => t.is_published && t.primary_profession_ids.includes(professionSlug),
  );
}

export function getToolsByCategory(categorySlug: string): Tool[] {
  return tools.filter(
    (t) => t.is_published && t.category_ids.includes(categorySlug),
  );
}

export function getToolsByTask(taskSlug: string): Tool[] {
  return tools.filter(
    (t) => t.is_published && t.task_ids.includes(taskSlug),
  );
}

export function getAlternatives(slug: string, count = 3): Tool[] {
  const source = tools.find((t) => t.slug === slug);
  if (!source) throw new Error(`Tool not found: "${slug}"`);

  return tools
    .filter(
      (t) =>
        t.is_published &&
        t.slug !== slug &&
        t.primary_profession_ids.some((id) =>
          source.primary_profession_ids.includes(id),
        ),
    )
    .slice(0, count);
}
