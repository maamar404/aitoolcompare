import { tools } from "@/data/tools";
import type { Tool } from "@/types";

export type CompareToolListItem = {
  slug: string;
  name: string;
  logo_url: string;
  symbol_url?: string;
  primary_profession_ids: string[];
};

export function getCompareToolList(): CompareToolListItem[] {
  return tools
    .filter((t) => t.is_published)
    .map((t) => ({
      slug: t.slug,
      name: t.name,
      logo_url: t.logo_url,
      symbol_url: t.symbol_url,
      primary_profession_ids: t.primary_profession_ids,
    }));
}

export function findPair(slugA: string, slugB: string): [Tool, Tool] {
  const a = tools.find((t) => t.slug === slugA);
  if (!a) throw new Error(`Tool not found: "${slugA}"`);
  const b = tools.find((t) => t.slug === slugB);
  if (!b) throw new Error(`Tool not found: "${slugB}"`);
  return [a, b];
}

export function canonicalizeSlugPair(a: string, b: string): [string, string] {
  return a <= b ? [a, b] : [b, a];
}
