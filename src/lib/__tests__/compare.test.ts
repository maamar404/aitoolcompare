import { describe, it, expect, vi } from "vitest";
import type { Tool } from "@/types";

const fixtureTools: Tool[] = [
  {
    slug: "alpha-tool",
    name: "Alpha Tool",
    tagline: "Tagline Alpha",
    description_short: "Short Alpha",
    description_long: "Long Alpha",
    logo_url: "/images/tools/alpha-tool/logo.svg",
    website_url: "https://alpha-tool.example.com",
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
    slug: "beta-tool",
    name: "Beta Tool",
    tagline: "Tagline Beta",
    description_short: "Short Beta",
    description_long: "Long Beta",
    logo_url: "/images/tools/beta-tool/logo.svg",
    website_url: "https://beta-tool.example.com",
    category_ids: ["writing-assistant"],
    primary_profession_ids: ["teachers"],
    task_ids: ["lesson-planning"],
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
    slug: "gamma-tool",
    name: "Gamma Tool",
    tagline: "Tagline Gamma",
    description_short: "Short Gamma",
    description_long: "Long Gamma",
    logo_url: "/images/tools/gamma-tool/logo.svg",
    website_url: "https://gamma-tool.example.com",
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
    is_published: false,
    affiliate_program_status: "pending",
  },
];

vi.mock("@/data/tools", () => ({ tools: fixtureTools }));

const { getCompareToolList, findPair, canonicalizeSlugPair } = await import(
  "../compare"
);

describe("getCompareToolList", () => {
  it("returns only published tools", () => {
    const list = getCompareToolList();
    expect(list.every((t) => !("is_published" in t))).toBe(true);
    const slugs = list.map((t) => t.slug);
    expect(slugs).toContain("alpha-tool");
    expect(slugs).toContain("beta-tool");
    expect(slugs).not.toContain("gamma-tool"); // unpublished
  });

  it("returns only minimal fields (slug, name, logo_url, primary_profession_ids)", () => {
    const list = getCompareToolList();
    const item = list[0];
    expect(item).toHaveProperty("slug");
    expect(item).toHaveProperty("name");
    expect(item).toHaveProperty("logo_url");
    expect(item).toHaveProperty("primary_profession_ids");
    expect(item).not.toHaveProperty("pricing_tiers");
    expect(item).not.toHaveProperty("description_long");
  });

  it("result is under 20KB when serialized", () => {
    const list = getCompareToolList();
    const bytes = Buffer.byteLength(JSON.stringify(list), "utf8");
    expect(bytes).toBeLessThan(20 * 1024);
  });
});

describe("findPair", () => {
  it("returns full Tool objects for both slugs", () => {
    const [a, b] = findPair("alpha-tool", "beta-tool");
    expect(a.slug).toBe("alpha-tool");
    expect(b.slug).toBe("beta-tool");
    expect(a.pricing_tiers).toBeDefined();
    expect(b.pricing_tiers).toBeDefined();
  });

  it("throws if first slug is not found", () => {
    expect(() => findPair("nonexistent", "beta-tool")).toThrow(
      'Tool not found: "nonexistent"',
    );
  });

  it("throws if second slug is not found", () => {
    expect(() => findPair("alpha-tool", "nonexistent")).toThrow(
      'Tool not found: "nonexistent"',
    );
  });

  it("works for unpublished tools (admin/preview use case)", () => {
    const [, b] = findPair("alpha-tool", "gamma-tool");
    expect(b.slug).toBe("gamma-tool");
    expect(b.is_published).toBe(false);
  });
});

describe("canonicalizeSlugPair", () => {
  it("returns slugs in alphabetical order when a < b", () => {
    const [first, second] = canonicalizeSlugPair("alpha-tool", "beta-tool");
    expect(first).toBe("alpha-tool");
    expect(second).toBe("beta-tool");
  });

  it("swaps slugs when a > b", () => {
    const [first, second] = canonicalizeSlugPair("beta-tool", "alpha-tool");
    expect(first).toBe("alpha-tool");
    expect(second).toBe("beta-tool");
  });

  it("handles equal slugs without error", () => {
    const [first, second] = canonicalizeSlugPair("same-tool", "same-tool");
    expect(first).toBe("same-tool");
    expect(second).toBe("same-tool");
  });

  it("is idempotent — calling twice gives the same result", () => {
    const once = canonicalizeSlugPair("zebra-tool", "aardvark-tool");
    const twice = canonicalizeSlugPair(...once);
    expect(once).toEqual(twice);
  });
});
