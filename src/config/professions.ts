export type ProfessionConfig = {
  slug: string;
  name: string;
  namePlural: string;
  href: string;
  description: string;
};

export const launchProfessions: ProfessionConfig[] = [
  {
    slug: "therapists",
    name: "Therapist",
    namePlural: "Therapists",
    href: "/for/therapists",
    description:
      "AI tools for clinical documentation, session notes, and practice management.",
  },
  {
    slug: "real-estate-agents",
    name: "Real Estate Agent",
    namePlural: "Real Estate Agents",
    href: "/for/real-estate-agents",
    description:
      "AI tools for listing copy, client communication, and market analysis.",
  },
  {
    slug: "teachers",
    name: "Teacher",
    namePlural: "Teachers",
    href: "/for/teachers",
    description:
      "AI tools for lesson planning, grading assistance, and classroom communication.",
  },
];

export const professionSlugs = launchProfessions.map((p) => p.slug) as [string, ...string[]];
