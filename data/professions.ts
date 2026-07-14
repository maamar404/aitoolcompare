import type { Profession } from "@/types";

export const professions: Profession[] = [
  {
    slug: "therapists",
    name: "Therapist",
    name_plural: "Therapists",
    description:
      "Mental health professionals — including psychotherapists, counsellors, psychologists, and social workers — who need AI tools for clinical documentation, session management, and practice administration.",
    hero_image_url: "/images/professions/therapists-hero.webp",
    hero_image_alt: "Best AI Tools for Therapists in 2026",
    top_tool_slugs: [],
    task_ids: ["progress-notes", "treatment-plans", "session-transcription", "meeting-summaries"],
    is_published: true,
  },
  {
    slug: "real-estate-agents",
    name: "Real Estate Agent",
    name_plural: "Real Estate Agents",
    description:
      "Licensed real estate professionals who need AI tools for property listing copywriting, client communication, market analysis, and transaction coordination.",
    hero_image_url: "/images/professions/real-estate-agents-hero.webp",
    hero_image_alt: "Best AI Tools for Real Estate Agents in 2026",
    top_tool_slugs: [],
    task_ids: ["listing-copywriting", "client-emails", "market-analysis", "meeting-summaries"],
    is_published: true,
  },
  {
    slug: "teachers",
    name: "Teacher",
    name_plural: "Teachers",
    description:
      "K-12 educators who need AI tools for lesson planning, grading, student feedback, and parent communication — without adding to an already stretched workload.",
    hero_image_url: "/images/professions/teachers-hero.webp",
    hero_image_alt: "Best AI Tools for Teachers in 2026",
    top_tool_slugs: [],
    task_ids: ["lesson-planning", "grading-feedback", "parent-communication", "meeting-summaries"],
    is_published: true,
  },
  {
    slug: "developers",
    name: "Developer",
    name_plural: "Developers",
    description:
      "Software engineers who need AI tools for code completion, code review, test generation, documentation, and agentic coding — without slowing down their workflow or exposing their codebase.",
    hero_image_url: "/images/professions/developers-hero.webp",
    hero_image_alt: "Best AI Tools for Developers in 2026",
    top_tool_slugs: ["cursor-ai", "claude-code", "github-copilot"],
    task_ids: ["code-completion", "code-review", "test-generation", "code-documentation", "cli-agent"],
    is_published: true,
  },
];

export function getProfessionBySlug(slug: string): Profession | undefined {
  return professions.find((p) => p.slug === slug);
}

export function getPublishedProfessions(): Profession[] {
  return professions.filter((p) => p.is_published);
}
