import { professions } from "@/data/professions";
import type { Profession } from "@/types";

export function getAllProfessions(): Profession[] {
  return professions.filter((p) => p.is_published);
}

export function getProfessionBySlug(slug: string): Profession {
  const profession = professions.find((p) => p.slug === slug);
  if (!profession) throw new Error(`Profession not found: "${slug}"`);
  return profession;
}
