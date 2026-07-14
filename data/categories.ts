import type { Category } from "@/types";

export const categories: Category[] = [
  {
    slug: "ai-scribe",
    name: "AI Scribe",
    description: "Tools that transcribe and summarise conversations into structured clinical or professional notes.",
  },
  {
    slug: "writing-assistant",
    name: "Writing Assistant",
    description: "Tools that help draft, edit, and improve written content — listings, emails, lesson plans, reports.",
  },
  {
    slug: "practice-management",
    name: "Practice Management",
    description: "All-in-one platforms covering scheduling, billing, documentation, and client communication.",
  },
  {
    slug: "image-generation",
    name: "Image Generation",
    description: "Tools that generate or edit images from text prompts — useful for marketing and content creation.",
  },
  {
    slug: "research-analysis",
    name: "Research & Analysis",
    description: "Tools that search, summarise, and synthesise information to support decision-making.",
  },
  {
    slug: "productivity",
    name: "Productivity",
    description: "General-purpose AI assistants and automation tools that speed up everyday professional workflows.",
  },
  {
    slug: "crm",
    name: "CRM",
    description: "Customer relationship management platforms that centralise leads, contacts, and follow-up workflows.",
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    description: "AI-powered tools that identify, score, and deliver prospective buyer or seller leads.",
  },
  {
    slug: "code-assistant",
    name: "Code Assistant",
    description: "AI pair programmers and IDEs that autocomplete, generate, and refactor code as you work.",
  },
  {
    slug: "code-review",
    name: "Code Review",
    description: "Tools that automatically review pull requests for bugs, security issues, and code quality.",
  },
  {
    slug: "cli-agent",
    name: "CLI Coding Agent",
    description: "Terminal-native AI agents that read a codebase, edit files, run commands, and commit autonomously.",
  },
  {
    slug: "dev-documentation",
    name: "Developer Documentation",
    description: "AI-native platforms that generate and maintain API references and developer-facing docs.",
  },
  {
    slug: "ai-terminal",
    name: "AI Terminal",
    description: "AI-augmented terminals that generate shell commands from natural language and run agents inline.",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
