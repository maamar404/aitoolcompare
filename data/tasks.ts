import type { Task } from "@/types";

export const tasks: Task[] = [
  // ── Therapists ──────────────────────────────────────────────
  {
    slug: "progress-notes",
    name: "Progress Notes",
    description: "Writing SOAP, DAP, BIRP, or free-form session notes after client appointments.",
    profession_ids: ["therapists"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "treatment-plans",
    name: "Treatment Plans",
    description: "Drafting and maintaining individualised treatment plans that meet insurance and regulatory requirements.",
    profession_ids: ["therapists"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "session-transcription",
    name: "Session Transcription",
    description: "Automatically transcribing therapy sessions to support documentation and supervision.",
    profession_ids: ["therapists"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "intake-assessments",
    name: "Intake Assessments",
    description: "Generating structured intake forms, psychosocial assessments, and diagnostic summaries for new clients.",
    profession_ids: ["therapists"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "billing-coding",
    name: "Billing & Coding",
    description: "Automating ICD-10 and CPT code assignment, E/M level selection, and insurance claim preparation.",
    profession_ids: ["therapists"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "patient-letters",
    name: "Patient Letters",
    description: "Drafting referral letters, discharge summaries, and patient instruction documents from session notes.",
    profession_ids: ["therapists"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "supervision-notes",
    name: "Supervision Notes",
    description: "Creating supervision session documentation and trainee progress notes for licensed supervisors.",
    profession_ids: ["therapists"],
    tool_slugs: [],
    is_published: true,
  },

  // ── Real estate agents ───────────────────────────────────────
  {
    slug: "listing-copywriting",
    name: "Listing Copywriting",
    description: "Writing compelling property descriptions for MLS listings, websites, and marketing materials.",
    profession_ids: ["real-estate-agents"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "client-emails",
    name: "Client Emails",
    description: "Drafting personalised follow-up emails, offer summaries, and market updates for buyers and sellers.",
    profession_ids: ["real-estate-agents"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "market-analysis",
    name: "Market Analysis",
    description: "Summarising comparable sales, market trends, and pricing strategies for client presentations.",
    profession_ids: ["real-estate-agents"],
    tool_slugs: [],
    is_published: true,
  },

  // ── Teachers ─────────────────────────────────────────────────
  {
    slug: "lesson-planning",
    name: "Lesson Planning",
    description: "Creating structured lesson plans, learning objectives, and differentiated activities.",
    profession_ids: ["teachers"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "grading-feedback",
    name: "Grading & Feedback",
    description: "Generating rubrics, grading drafts, and writing personalised student feedback at scale.",
    profession_ids: ["teachers"],
    tool_slugs: [],
    is_published: true,
  },
  {
    slug: "parent-communication",
    name: "Parent Communication",
    description: "Drafting newsletters, progress reports, and individual parent messages.",
    profession_ids: ["teachers"],
    tool_slugs: [],
    is_published: true,
  },

  // ── Cross-profession ─────────────────────────────────────────
  {
    slug: "meeting-summaries",
    name: "Meeting Summaries",
    description: "Turning recorded or live meetings into structured summaries with action items.",
    profession_ids: ["therapists", "real-estate-agents", "teachers"],
    tool_slugs: [],
    is_published: true,
  },
];

export function getTaskBySlug(slug: string): Task | undefined {
  return tasks.find((t) => t.slug === slug);
}

export function getTasksByProfession(professionSlug: string): Task[] {
  return tasks.filter((t) => t.profession_ids.includes(professionSlug));
}
