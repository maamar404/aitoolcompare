import { describe, it, expect } from "vitest";
import { getAllProfessions, getProfessionBySlug } from "../professions";

describe("getAllProfessions", () => {
  it("returns only published professions", () => {
    const result = getAllProfessions();
    expect(result.length).toBeGreaterThan(0);
    result.forEach((p) => expect(p.is_published).toBe(true));
  });

  it("includes therapists, real-estate-agents, teachers", () => {
    const slugs = getAllProfessions().map((p) => p.slug);
    expect(slugs).toContain("therapists");
    expect(slugs).toContain("real-estate-agents");
    expect(slugs).toContain("teachers");
  });
});

describe("getProfessionBySlug", () => {
  it("returns the correct profession for a known slug", () => {
    const p = getProfessionBySlug("therapists");
    expect(p.slug).toBe("therapists");
    expect(p.name).toBeTruthy();
    expect(p.name_plural).toBeTruthy();
    expect(p.description.length).toBeGreaterThan(0);
    expect(Array.isArray(p.task_ids)).toBe(true);
  });

  it("returns real-estate-agents correctly", () => {
    const p = getProfessionBySlug("real-estate-agents");
    expect(p.slug).toBe("real-estate-agents");
  });

  it("throws for an unknown slug", () => {
    expect(() => getProfessionBySlug("unknown-profession")).toThrow(
      'Profession not found: "unknown-profession"',
    );
  });
});
