import type { Tool } from "@/types";

export const tools: Tool[] = [
  // Tools are added in Task 16 after reviews are ready.
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getPublishedTools(): Tool[] {
  return tools.filter((t) => t.is_published);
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
