import { describe, it, expect } from "vitest";
import {
  buildReviewSchema,
  buildComparisonSchema,
  buildArticleSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
} from "../seo";
import type { Tool } from "@/types";
import type { ReviewFrontmatter, ComparisonFrontmatter, BlogFrontmatter } from "@/types";

// ── Fixtures ──────────────────────────────────────────────────────────────────

const toolA: Tool = {
  slug: "mentalyc",
  name: "Mentalyc",
  tagline: "AI notes for therapists",
  description_short: "AI-powered clinical documentation.",
  description_long: "Long description.",
  logo_url: "/images/tools/mentalyc/logo.svg",
  website_url: "https://www.mentalyc.com",
  affiliate_slug: "mentalyc",
  category_ids: ["ai-scribe"],
  primary_profession_ids: ["therapists"],
  task_ids: ["progress-notes"],
  is_hipaa_compliant: true,
  hipaa_baa_available: true,
  is_soc2_compliant: true,
  trains_on_user_data: false,
  has_free_tier: false,
  has_free_trial: true,
  trial_days: 14,
  starting_price_usd: 19.99,
  pricing_model: "tiered",
  pricing_tiers: [],
  key_features: ["AI notes"],
  integrations: [],
  ratings: { ease_of_use: 4.4, feature_depth: 4.4, value_for_money: 4.4, compliance_security: 4.4, support_reliability: 4.4 },
  rating: 4.4,
  pros: ["Pro 1", "Pro 2", "Pro 3"],
  cons: ["Con 1", "Con 2"],
  best_for: ["Solo therapists"],
  not_for: ["Large teams"],
  verdict_short: "Best for solo therapists.",
  last_reviewed_at: "2026-05-13",
  last_data_updated_at: "2026-05-13",
  is_published: true,
  affiliate_program_status: "pending",
};

const toolB: Tool = {
  ...toolA,
  slug: "upheal",
  name: "Upheal",
  tagline: "All-in-one therapy platform",
  website_url: "https://www.upheal.io",
  affiliate_slug: "upheal",
  rating: 4.3,
  verdict_short: "Best value for part-time therapists.",
};

const reviewFm: ReviewFrontmatter = {
  type: "review",
  tool_slug: "mentalyc",
  profession_slug: "therapists",
  title: "Mentalyc Review for Therapists 2026",
  description: "We tested Mentalyc for 30 days. Here is the honest verdict.",
  slug: "mentalyc-review",
  rating: 4.4,
  verdict_short: "Best for solo therapists.",
  published_at: "2026-05-13",
  last_data_updated_at: "2026-05-13",
  reviewed_by: "Test Author",
  faqs: [
    { question: "Is it HIPAA compliant?", answer: "Yes." },
  ],
};

const comparisonFm: ComparisonFrontmatter = {
  type: "comparison",
  tool_a_slug: "mentalyc",
  tool_b_slug: "upheal",
  primary_profession_slug: "therapists",
  title: "Mentalyc vs Upheal for Therapists",
  description: "We tested both for 30 days. Here is the honest comparison.",
  slug: "mentalyc-vs-upheal",
  verdict_one_liner: "Mentalyc wins on format variety; Upheal wins on value.",
  winner_price: "b",
  winner_features: "a",
  winner_compliance: "tie",
  winner_solo: "b",
  winner_team: "b",
  pick_a_when: ["You need EMDR templates", "Format variety is critical"],
  pick_b_when: ["You want telehealth included", "Low session volume"],
  faqs: [{ question: "Which is cheaper?", answer: "Upheal for low volume." }],
  published_at: "2026-05-13",
  last_data_updated_at: "2026-05-13",
};

const blogFm: BlogFrontmatter = {
  type: "blog",
  title: "Why AI Scribes Are Changing Therapy",
  description: "A look at how AI documentation tools are reshaping mental health practice.",
  slug: "ai-scribes-changing-therapy",
  excerpt: "AI scribes are reshaping mental health practice.",
  published_at: "2026-05-13",
  updated_at: "2026-05-13",
  tags: ["ai", "therapy"],
  author: "Test Author",
};

// ── Tests ─────────────────────────────────────────────────────────────────────

describe("buildReviewSchema", () => {
  it("returns an array with SoftwareApplication and Review schemas", () => {
    const schemas = buildReviewSchema(toolA, reviewFm) as Record<string, unknown>[];
    expect(schemas[0]?.["@type"]).toBe("SoftwareApplication");
    expect(schemas[1]?.["@type"]).toBe("Review");
  });

  it("SoftwareApplication has required fields", () => {
    const app = buildReviewSchema(toolA, reviewFm)[0] as Record<string, unknown>;
    expect(app["name"]).toBe("Mentalyc");
    expect(app).toHaveProperty("url");
    expect(app).toHaveProperty("aggregateRating");
    const rating = app["aggregateRating"] as Record<string, unknown>;
    expect(rating["ratingValue"]).toBe(4.4);
    expect(rating["bestRating"]).toBe(5);
  });

  it("Review has author and datePublished", () => {
    const review = buildReviewSchema(toolA, reviewFm)[1] as Record<string, unknown>;
    expect(review).toHaveProperty("author");
    expect(review["datePublished"]).toBe("2026-05-13");
    expect(review).toHaveProperty("itemReviewed");
  });

  it("offers block is present when starting_price_usd is set", () => {
    const app = buildReviewSchema(toolA, reviewFm)[0] as Record<string, unknown>;
    expect(app).toHaveProperty("offers");
    const offer = app["offers"] as Record<string, unknown>;
    expect(offer["price"]).toBe(19.99);
    expect(offer["priceCurrency"]).toBe("USD");
  });

  it("offers block is absent when starting_price_usd is null", () => {
    const nullPriceTool = { ...toolA, starting_price_usd: null };
    const app = buildReviewSchema(nullPriceTool, reviewFm)[0] as Record<string, unknown>;
    expect(app["offers"]).toBeUndefined();
  });
});

describe("buildComparisonSchema", () => {
  it("returns Article schema with both tools in mentions", () => {
    const schema = buildComparisonSchema(toolA, toolB, comparisonFm);
    expect(schema["@type"]).toBe("Article");
    expect(schema).toHaveProperty("headline", comparisonFm.title);
    expect(schema).toHaveProperty("datePublished");
    const mentions = schema["mentions"] as unknown[];
    expect(mentions).toHaveLength(2);
    const names = mentions.map((m) => (m as Record<string, unknown>)["name"]);
    expect(names).toContain("Mentalyc");
    expect(names).toContain("Upheal");
  });
});

describe("buildArticleSchema", () => {
  it("returns Article schema with required fields", () => {
    const schema = buildArticleSchema(blogFm);
    expect(schema["@type"]).toBe("Article");
    expect(schema).toHaveProperty("headline", blogFm.title);
    expect(schema).toHaveProperty("datePublished", blogFm.published_at);
    expect(schema).toHaveProperty("dateModified", blogFm.updated_at);
    expect(schema).toHaveProperty("author");
    expect(schema).toHaveProperty("publisher");
  });
});

describe("buildOrganizationSchema", () => {
  it("returns Organization schema", () => {
    const schema = buildOrganizationSchema();
    expect(schema["@type"]).toBe("Organization");
    expect(schema).toHaveProperty("name");
    expect(schema).toHaveProperty("url");
    expect(schema).toHaveProperty("logo");
  });
});

describe("buildWebSiteSchema", () => {
  it("returns WebSite schema with SearchAction", () => {
    const schema = buildWebSiteSchema();
    expect(schema["@type"]).toBe("WebSite");
    expect(schema).toHaveProperty("potentialAction");
    const action = schema["potentialAction"] as Record<string, unknown>;
    expect(action["@type"]).toBe("SearchAction");
  });
});

describe("buildFaqSchema", () => {
  it("returns FAQPage schema with mainEntity", () => {
    const faqs = [
      { question: "Q1?", answer: "A1." },
      { question: "Q2?", answer: "A2." },
    ];
    const schema = buildFaqSchema(faqs);
    expect(schema["@type"]).toBe("FAQPage");
    const entities = schema["mainEntity"] as unknown[];
    expect(entities).toHaveLength(2);
    const first = entities[0] as Record<string, unknown>;
    expect(first["@type"]).toBe("Question");
    expect(first["name"]).toBe("Q1?");
    const answer = first["acceptedAnswer"] as Record<string, unknown>;
    expect(answer["@type"]).toBe("Answer");
    expect(answer["text"]).toBe("A1.");
  });
});

describe("buildBreadcrumbSchema", () => {
  it("returns BreadcrumbList with correct positions", () => {
    const items = [
      { label: "Home", href: "/" },
      { label: "Therapists", href: "/for/therapists" },
      { label: "Mentalyc Review", href: "/for/therapists/mentalyc-review" },
    ];
    const schema = buildBreadcrumbSchema(items);
    expect(schema["@type"]).toBe("BreadcrumbList");
    const list = schema["itemListElement"] as unknown[];
    expect(list).toHaveLength(3);
    const first = list[0] as Record<string, unknown>;
    expect(first["position"]).toBe(1);
    expect(first["name"]).toBe("Home");
    const last = list[2] as Record<string, unknown>;
    expect(last["position"]).toBe(3);
  });
});
