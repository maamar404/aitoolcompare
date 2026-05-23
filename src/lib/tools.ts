import { tools } from "@/data/tools";
import type { Tool, RatingBreakdown } from "@/types";

// Weights: feature_depth 25%, compliance_security 25%, ease_of_use 20%,
// value_for_money 20%, support_reliability 10%
export function computeRating(r: RatingBreakdown): number {
  const raw =
    r.feature_depth * 0.25 +
    r.compliance_security * 0.25 +
    r.ease_of_use * 0.2 +
    r.value_for_money * 0.2 +
    r.support_reliability * 0.1;
  return Math.round(raw * 10) / 10;
}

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

  const sharedCategoryScore = (t: Tool) =>
    t.category_ids.filter((id) => source.category_ids.includes(id)).length;

  const sharedTaskScore = (t: Tool) =>
    t.task_ids.filter((id) => source.task_ids.includes(id)).length;

  const sharedProfessionScore = (t: Tool) =>
    t.primary_profession_ids.filter((id) =>
      source.primary_profession_ids.includes(id),
    ).length;

  return tools
    .filter(
      (t) =>
        t.is_published &&
        t.slug !== slug &&
        t.primary_profession_ids.some((id) =>
          source.primary_profession_ids.includes(id),
        ),
    )
    .map((t) => ({
      tool: t,
      // Score by shared categories (most important), then tasks, then profession
      score:
        sharedCategoryScore(t) * 10 +
        sharedTaskScore(t) * 3 +
        sharedProfessionScore(t),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      // Tiebreak: prefer tools with a rating closer to the source
      return (
        Math.abs(a.tool.rating - source.rating) -
        Math.abs(b.tool.rating - source.rating)
      );
    })
    .slice(0, count)
    .map(({ tool }) => tool);
}
