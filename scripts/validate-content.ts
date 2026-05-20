/**
 * Pre-build validation script.
 * Validates all static data files against their Zod schemas.
 * Exits 1 on any validation error so the build fails fast.
 */

import { z, ZodError } from "zod";
import { professions } from "../data/professions";
import { tasks } from "../data/tasks";
import { categories } from "../data/categories";
import { tools } from "../data/tools";

let passed = 0;
let failed = 0;

function check(label: string, fn: () => void) {
  try {
    fn();
    console.log(`PASS  ${label}`);
    passed++;
  } catch (e) {
    if (e instanceof ZodError) {
      console.error(`FAIL  ${label}`);
      e.issues.forEach((issue) =>
        console.error(`      [${issue.path.join(".")}] ${issue.message}`),
      );
    } else {
      console.error(`FAIL  ${label} — unexpected error:`, e);
    }
    failed++;
  }
}

// ── Profession schema ────────────────────────────────────────────────────────

const professionSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/, "slug must be kebab-case"),
  name: z.string().min(1),
  name_plural: z.string().min(1),
  description: z.string().min(20),
  hero_image_url: z.string().optional(),
  top_tool_slugs: z.array(z.string()),
  task_ids: z.array(z.string().min(1)).min(1),
  is_published: z.boolean(),
});

// ── Task schema ──────────────────────────────────────────────────────────────

const taskSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/, "slug must be kebab-case"),
  name: z.string().min(1),
  description: z.string().min(10),
  profession_ids: z.array(z.string().min(1)).min(1),
  tool_slugs: z.array(z.string()),
  is_published: z.boolean(),
});

// ── Category schema ──────────────────────────────────────────────────────────

const categorySchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/, "slug must be kebab-case"),
  name: z.string().min(1),
  description: z.string().min(10),
});

// ── Tool schema ──────────────────────────────────────────────────────────────

const pricingTierSchema = z.object({
  name: z.string().min(1),
  monthly_usd: z.number().nullable(),
  annual_usd: z.number().nullable().optional(),
  per_unit_label: z.string().optional(),
  features: z.array(z.string().min(1)),
  user_limit: z.number().nullable().optional(),
  usage_limits: z.record(z.string(), z.number()).optional(),
  is_recommended: z.boolean().optional(),
});

const integrationSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["native", "zapier", "api", "webhook"]),
  notes: z.string().optional(),
});

const ratingBreakdownSchema = z.object({
  ease_of_use: z.number().min(0).max(5),
  feature_depth: z.number().min(0).max(5),
  value_for_money: z.number().min(0).max(5),
  compliance_security: z.number().min(0).max(5),
  support_reliability: z.number().min(0).max(5),
});

const toolSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/, "slug must be kebab-case"),
  name: z.string().min(1),
  tagline: z.string().min(1),
  description_short: z.string().min(1),
  description_long: z.string().min(1),
  logo_url: z.string().min(1),
  hero_screenshot_url: z.string().optional(),
  website_url: z.url(),
  affiliate_slug: z.string().optional(),
  category_ids: z.array(z.string().min(1)).min(1),
  primary_profession_ids: z.array(z.string().min(1)).min(1),
  task_ids: z.array(z.string()),
  founded_year: z.number().int().optional(),
  launched_year: z.number().int().optional(),
  hq_location: z.string().optional(),
  employee_count: z.string().optional(),
  user_count: z.string().optional(),
  platforms: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  is_hipaa_compliant: z.boolean(),
  hipaa_baa_available: z.boolean(),
  is_soc2_compliant: z.boolean().optional(),
  is_ferpa_compliant: z.boolean().optional(),
  data_retention_policy: z.string().optional(),
  trains_on_user_data: z.boolean(),
  has_free_tier: z.boolean(),
  has_free_trial: z.boolean(),
  trial_days: z.number().int().optional(),
  starting_price_usd: z.number().nullable(),
  pricing_model: z.enum(["per-user", "usage-based", "flat", "tiered", "custom"]),
  pricing_tiers: z.array(pricingTierSchema),
  key_features: z.array(z.string().min(1)).min(1),
  integrations: z.array(integrationSchema),
  ratings: ratingBreakdownSchema,
  rating: z.number().min(0).max(5),
  pros: z.array(z.string().min(1)).min(3).max(5),
  cons: z.array(z.string().min(1)).min(2).max(4),
  best_for: z.array(z.string().min(1)).min(1),
  not_for: z.array(z.string().min(1)).min(1),
  verdict_short: z.string().min(1),
  last_reviewed_at: z.iso.date(),
  last_data_updated_at: z.iso.date(),
  is_published: z.boolean(),
  affiliate_program_status: z.enum(["active", "pending", "none"]),
});

// ── Run validations ──────────────────────────────────────────────────────────

const professionSlugs = new Set(professions.map((p) => p.slug));
const taskSlugs = new Set(tasks.map((t) => t.slug));
const categorySlugs = new Set(categories.map((c) => c.slug));

check("professions array — all entries valid", () => {
  z.array(professionSchema).parse(professions);
});

check("professions — no duplicate slugs", () => {
  const seen = new Set<string>();
  professions.forEach((p) => {
    if (seen.has(p.slug)) throw new ZodError([{
      code: "custom",
      path: ["slug"],
      message: `Duplicate profession slug: "${p.slug}"`,
    }]);
    seen.add(p.slug);
  });
});

check("professions — task_ids reference valid task slugs", () => {
  professions.forEach((p) => {
    p.task_ids.forEach((id) => {
      if (!taskSlugs.has(id)) {
        throw new ZodError([{
          code: "custom",
          path: ["task_ids"],
          message: `Profession "${p.slug}" references unknown task: "${id}"`,
        }]);
      }
    });
  });
});

check("tasks array — all entries valid", () => {
  z.array(taskSchema).parse(tasks);
});

check("tasks — no duplicate slugs", () => {
  const seen = new Set<string>();
  tasks.forEach((t) => {
    if (seen.has(t.slug)) throw new ZodError([{
      code: "custom",
      path: ["slug"],
      message: `Duplicate task slug: "${t.slug}"`,
    }]);
    seen.add(t.slug);
  });
});

check("tasks — profession_ids reference valid profession slugs", () => {
  tasks.forEach((t) => {
    t.profession_ids.forEach((id) => {
      if (!professionSlugs.has(id)) {
        throw new ZodError([{
          code: "custom",
          path: ["profession_ids"],
          message: `Task "${t.slug}" references unknown profession: "${id}"`,
        }]);
      }
    });
  });
});

check("categories array — all entries valid", () => {
  z.array(categorySchema).parse(categories);
});

check("categories — no duplicate slugs", () => {
  const seen = new Set<string>();
  categories.forEach((c) => {
    if (seen.has(c.slug)) throw new ZodError([{
      code: "custom",
      path: ["slug"],
      message: `Duplicate category slug: "${c.slug}"`,
    }]);
    seen.add(c.slug);
  });
});

check("tools array — all entries valid", () => {
  z.array(toolSchema).parse(tools);
});

check("tools — no duplicate slugs", () => {
  const seen = new Set<string>();
  tools.forEach((t) => {
    if (seen.has(t.slug)) throw new ZodError([{
      code: "custom",
      path: ["slug"],
      message: `Duplicate tool slug: "${t.slug}"`,
    }]);
    seen.add(t.slug);
  });
});

check("tools — category_ids reference valid categories", () => {
  tools.forEach((t) => {
    t.category_ids.forEach((id) => {
      if (!categorySlugs.has(id)) {
        throw new ZodError([{
          code: "custom",
          path: ["category_ids"],
          message: `Tool "${t.slug}" references unknown category: "${id}"`,
        }]);
      }
    });
  });
});

check("tools — primary_profession_ids reference valid professions", () => {
  tools.forEach((t) => {
    t.primary_profession_ids.forEach((id) => {
      if (!professionSlugs.has(id)) {
        throw new ZodError([{
          code: "custom",
          path: ["primary_profession_ids"],
          message: `Tool "${t.slug}" references unknown profession: "${id}"`,
        }]);
      }
    });
  });
});

// ── MDX frontmatter validation ───────────────────────────────────────────────

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  reviewFrontmatterSchema,
  comparisonFrontmatterSchema,
  pillarFrontmatterSchema,
  blogPostFrontmatterSchema,
} from "../src/lib/schemas";
import type { ZodType } from "zod";

const CONTENT_ROOT = path.join(process.cwd(), "content");

// Map top-level content directories to their Zod schemas.
const SCHEMA_BY_DIR: Record<string, ZodType> = {
  reviews: reviewFrontmatterSchema,
  comparisons: comparisonFrontmatterSchema,
  pillars: pillarFrontmatterSchema,
  blog: blogPostFrontmatterSchema,
};

// Directories that contain free-form MDX with no required frontmatter schema.
const SKIP_DIRS = new Set(["pages"]);

function walkMdx(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkMdx(full);
    if (entry.isFile() && entry.name.endsWith(".mdx")) return [full];
    return [];
  });
}

const mdxFiles = walkMdx(CONTENT_ROOT);

for (const filePath of mdxFiles) {
  // Derive the top-level directory name relative to CONTENT_ROOT.
  const rel = path.relative(CONTENT_ROOT, filePath);
  const topDir = rel.split(path.sep)[0] ?? "";
  const schema = SCHEMA_BY_DIR[topDir];

  if (!schema) {
    // Free-form directories (e.g. pages/) have no frontmatter schema — skip silently.
    if (SKIP_DIRS.has(topDir)) continue;
    check(`MDX ${rel} — unknown content directory "${topDir}"`, () => {
      throw new ZodError([
        {
          code: "custom",
          path: [],
          message: `No schema registered for content directory "${topDir}". Expected one of: ${Object.keys(SCHEMA_BY_DIR).join(", ")}`,
        },
      ]);
    });
    continue;
  }

  check(`MDX ${rel} — frontmatter valid`, () => {
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(raw);
    schema.parse(data);
  });
}

// ── Summary ──────────────────────────────────────────────────────────────────

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  process.exit(1);
}
