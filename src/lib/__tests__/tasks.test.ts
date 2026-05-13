import { describe, it, expect } from "vitest";
import { getAllTasks, getTaskBySlug, getTasksByProfession } from "../tasks";

describe("getAllTasks", () => {
  it("returns only published tasks", () => {
    const result = getAllTasks();
    expect(result.length).toBeGreaterThan(0);
    result.forEach((t) => expect(t.is_published).toBe(true));
  });

  it("includes progress-notes and lesson-planning", () => {
    const slugs = getAllTasks().map((t) => t.slug);
    expect(slugs).toContain("progress-notes");
    expect(slugs).toContain("lesson-planning");
  });
});

describe("getTaskBySlug", () => {
  it("returns the correct task for a known slug", () => {
    const t = getTaskBySlug("progress-notes");
    expect(t.slug).toBe("progress-notes");
    expect(t.name).toBeTruthy();
    expect(t.description.length).toBeGreaterThan(0);
    expect(Array.isArray(t.profession_ids)).toBe(true);
  });

  it("throws for an unknown slug", () => {
    expect(() => getTaskBySlug("nonexistent-task")).toThrow(
      'Task not found: "nonexistent-task"',
    );
  });
});

describe("getTasksByProfession", () => {
  it("returns tasks for therapists", () => {
    const result = getTasksByProfession("therapists");
    expect(result.length).toBeGreaterThan(0);
    result.forEach((t) =>
      expect(t.profession_ids).toContain("therapists"),
    );
  });

  it("returns tasks for teachers", () => {
    const result = getTasksByProfession("teachers");
    const slugs = result.map((t) => t.slug);
    expect(slugs).toContain("lesson-planning");
    expect(slugs).toContain("grading-feedback");
  });

  it("returns empty array for an unknown profession", () => {
    expect(getTasksByProfession("unknown-profession")).toEqual([]);
  });

  it("meeting-summaries appears for all three professions", () => {
    ["therapists", "real-estate-agents", "teachers"].forEach((prof) => {
      const slugs = getTasksByProfession(prof).map((t) => t.slug);
      expect(slugs).toContain("meeting-summaries");
    });
  });
});
