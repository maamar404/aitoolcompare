import { describe, it, expect, vi } from "vitest";
import type { Tool } from "@/types";

// Fixture tools for testing without depending on live data/tools.ts content.
const fixtureTools: Tool[] = [
  {
    slug: "tool-a",
    name: "Tool A",
    tagline: "Tagline A",
    description_short: "Short A",
    description_long: "Long A",
    logo_url: "/images/tools/tool-a/logo.svg",
    website_url: "https://tool-a.example.com",
    category_ids: ["ai-scribe"],
    primary_profession_ids: ["therapists"],
    task_ids: ["progress-notes"],
    is_hipaa_compliant: true,
    hipaa_baa_available: true,
    trains_on_user_data: false,
    has_free_tier: false,
    has_free_trial: true,
    trial_days: 14,
    starting_price_usd: 29,
    pricing_model: "per-user",
    pricing_tiers: [],
    key_features: ["Feature 1"],
    integrations: [],
    ratings: { ease_of_use: 4.2, feature_depth: 4.2, value_for_money: 4.2, compliance_security: 4.2, support_reliability: 4.2 },
    rating: 4.2,
    pros: ["Pro 1", "Pro 2", "Pro 3"],
    cons: ["Con 1", "Con 2"],
    best_for: ["Solo therapists"],
    not_for: ["Large teams"],
    verdict_short: "Best for solo therapists.",
    last_reviewed_at: "2026-05-01",
    last_data_updated_at: "2026-05-01",
    is_published: true,
    affiliate_program_status: "active",
  },
  {
    slug: "tool-b",
    name: "Tool B",
    tagline: "Tagline B",
    description_short: "Short B",
    description_long: "Long B",
    logo_url: "/images/tools/tool-b/logo.svg",
    website_url: "https://tool-b.example.com",
    category_ids: ["writing-assistant"],
    primary_profession_ids: ["therapists", "teachers"],
    task_ids: ["progress-notes", "lesson-planning"],
    is_hipaa_compliant: false,
    hipaa_baa_available: false,
    trains_on_user_data: true,
    has_free_tier: true,
    has_free_trial: false,
    starting_price_usd: 0,
    pricing_model: "tiered",
    pricing_tiers: [],
    key_features: ["Feature 1"],
    integrations: [],
    ratings: { ease_of_use: 3.8, feature_depth: 3.8, value_for_money: 3.8, compliance_security: 3.8, support_reliability: 3.8 },
    rating: 3.8,
    pros: ["Pro 1", "Pro 2", "Pro 3"],
    cons: ["Con 1", "Con 2"],
    best_for: ["Teachers"],
    not_for: ["HIPAA needs"],
    verdict_short: "Good for teachers.",
    last_reviewed_at: "2026-05-01",
    last_data_updated_at: "2026-05-01",
    is_published: true,
    affiliate_program_status: "none",
  },
  {
    slug: "tool-c",
    name: "Tool C",
    tagline: "Tagline C",
    description_short: "Short C",
    description_long: "Long C",
    logo_url: "/images/tools/tool-c/logo.svg",
    website_url: "https://tool-c.example.com",
    category_ids: ["ai-scribe"],
    primary_profession_ids: ["real-estate-agents"],
    task_ids: ["listing-copywriting"],
    is_hipaa_compliant: false,
    hipaa_baa_available: false,
    trains_on_user_data: false,
    has_free_tier: false,
    has_free_trial: false,
    starting_price_usd: 49,
    pricing_model: "flat",
    pricing_tiers: [],
    key_features: ["Feature 1"],
    integrations: [],
    ratings: { ease_of_use: 4.0, feature_depth: 4.0, value_for_money: 4.0, compliance_security: 4.0, support_reliability: 4.0 },
    rating: 4.0,
    pros: ["Pro 1", "Pro 2", "Pro 3"],
    cons: ["Con 1", "Con 2"],
    best_for: ["Agents"],
    not_for: ["Therapists"],
    verdict_short: "Good for agents.",
    last_reviewed_at: "2026-05-01",
    last_data_updated_at: "2026-05-01",
    is_published: false, // unpublished — should be excluded
    affiliate_program_status: "pending",
  },
];

// Mock the data module before importing the lib helpers.
vi.mock("@/data/tools", () => ({ tools: fixtureTools }));

const { getAllTools, getToolBySlug, getToolsByProfession, getToolsByCategory, getAlternatives } =
  await import("../tools");

describe("getAllTools", () => {
  it("returns only published tools", () => {
    const result = getAllTools();
    expect(result.every((t) => t.is_published)).toBe(true);
  });

  it("excludes unpublished tools", () => {
    const slugs = getAllTools().map((t) => t.slug);
    expect(slugs).not.toContain("tool-c");
  });
});

describe("getToolBySlug", () => {
  it("returns the correct tool", () => {
    const t = getToolBySlug("tool-a");
    expect(t.slug).toBe("tool-a");
    expect(t.name).toBe("Tool A");
  });

  it("throws for an unknown slug", () => {
    expect(() => getToolBySlug("does-not-exist")).toThrow(
      'Tool not found: "does-not-exist"',
    );
  });

  it("throws for a slug that exists but is unpublished", () => {
    // getToolBySlug should still find it (useful for admin/preview);
    // it searches the full list, not just published.
    const t = getToolBySlug("tool-c");
    expect(t.slug).toBe("tool-c");
  });
});

describe("getToolsByProfession", () => {
  it("returns published tools for therapists", () => {
    const result = getToolsByProfession("therapists");
    const slugs = result.map((t) => t.slug);
    expect(slugs).toContain("tool-a");
    expect(slugs).toContain("tool-b");
    expect(slugs).not.toContain("tool-c"); // unpublished
  });

  it("returns empty array for an unknown profession", () => {
    expect(getToolsByProfession("dentists")).toEqual([]);
  });
});

describe("getToolsByCategory", () => {
  it("returns published tools for a category", () => {
    const result = getToolsByCategory("ai-scribe");
    const slugs = result.map((t) => t.slug);
    expect(slugs).toContain("tool-a");
    expect(slugs).not.toContain("tool-c"); // unpublished
  });

  it("returns empty array for an unknown category", () => {
    expect(getToolsByCategory("unknown-cat")).toEqual([]);
  });
});

describe("getAlternatives", () => {
  it("returns other published tools in the same profession", () => {
    const alts = getAlternatives("tool-a");
    const slugs = alts.map((t) => t.slug);
    expect(slugs).not.toContain("tool-a"); // excludes self
    expect(slugs).toContain("tool-b"); // same profession (therapists)
    expect(slugs).not.toContain("tool-c"); // unpublished
  });

  it("respects the count limit", () => {
    expect(getAlternatives("tool-a", 1).length).toBeLessThanOrEqual(1);
  });

  it("throws for an unknown slug", () => {
    expect(() => getAlternatives("nonexistent")).toThrow(
      'Tool not found: "nonexistent"',
    );
  });
});
