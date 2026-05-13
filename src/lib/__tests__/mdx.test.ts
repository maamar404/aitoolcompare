import { describe, it, expect } from "vitest";
import { getMdxBySlug, getAllMdx, getAllMdxSlugs } from "../mdx";
import type { ReviewFrontmatter } from "@/types";

describe("getMdxBySlug", () => {
  it("parses the test review MDX file and validates frontmatter", () => {
    const result = getMdxBySlug("reviews/test", "sample");

    expect(result.slug).toBe("sample");
    expect(result.content).toBeTruthy();
    expect(result.content.length).toBeGreaterThan(100);

    const fm = result.frontmatter as ReviewFrontmatter;
    expect(fm.type).toBe("review");
    expect(fm.tool_slug).toBe("mentalyc");
    expect(fm.profession_slug).toBe("therapists");
    expect(fm.slug).toBe("sample");
    expect(fm.rating).toBe(4.4);
    expect(fm.published_at).toBe("2026-05-13");
    expect(fm.faqs.length).toBeGreaterThanOrEqual(5);
    expect(fm.faqs[0]).toHaveProperty("question");
    expect(fm.faqs[0]).toHaveProperty("answer");
  });

  it("content includes the MDX body without frontmatter", () => {
    const { content } = getMdxBySlug("reviews/test", "sample");
    expect(content).toContain("## What Mentalyc does well");
    expect(content).not.toContain("tool_slug:");
  });

  it("throws for a non-existent slug", () => {
    expect(() => getMdxBySlug("reviews/test", "does-not-exist")).toThrow(
      "MDX file not found",
    );
  });

  it("throws for an unknown directory root", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => getMdxBySlug("unknown/sub" as any, "sample")).toThrow(
      'No Zod schema registered for content directory: "unknown"',
    );
  });
});

describe("getAllMdx", () => {
  it("returns an array with the test file", () => {
    const results = getAllMdx("reviews/test");
    expect(results.length).toBeGreaterThanOrEqual(1);
    const slugs = results.map((r) => r.slug);
    expect(slugs).toContain("sample");
  });

  it("returns empty array for a non-existent directory", () => {
    expect(getAllMdx("reviews/nonexistent")).toEqual([]);
  });
});

describe("getAllMdxSlugs", () => {
  it("returns slugs without .mdx extension", () => {
    const slugs = getAllMdxSlugs("reviews/test");
    expect(slugs).toContain("sample");
    slugs.forEach((s) => expect(s).not.toMatch(/\.mdx$/));
  });
});
