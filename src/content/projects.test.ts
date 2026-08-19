import { describe, expect, it } from "vitest";
import { projects, publishedProjects } from "./projects";

describe("project content", () => {
  it("keeps project slugs unique", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("publishes only complete case studies", () => {
    expect(publishedProjects.length).toBeGreaterThan(0);

    publishedProjects.forEach((project) => {
      expect(project.caseStudy.context).not.toHaveLength(0);
      expect(project.caseStudy.approach.length).toBeGreaterThan(0);
      expect(project.caseStudy.outcomes.length).toBeGreaterThan(0);
      expect(project.cover.width).toBeGreaterThan(0);
      expect(project.cover.height).toBeGreaterThan(0);
      expect(project.cover.alt).not.toHaveLength(0);
    });
  });
});
