import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { education } from "@/config/education";
import { experience } from "@/config/experience";
import { projectsConfig } from "@/config/projects";
import { getProjectCaseStudy, resolveProjectLinks } from "@/config/project-case-studies";
import { siteConfig } from "@/config/site";
import { getPortfolioKnowledgeBase } from "@/lib/ai/knowledge-base";

describe("resume-backed portfolio", () => {
  it("uses the supplied identity, roles, education and certification", () => {
    assert.equal(siteConfig.personal.fullName, "Shrey Tripathi");
    assert.deepEqual(experience.map((item) => item.company), ["Katagoge", "Independent / Freelance"]);
    assert.equal(education.institution, "Goel Institute of Technology and Management");
    assert.equal("cgpa" in education, false);
    assert.equal("logo" in education, false);
    assert.equal(siteConfig.certifications.items[0].url, undefined);
  });

  it("keeps resume projects navigable without invented external links or artwork", () => {
    assert.deepEqual(projectsConfig.map((project) => project.id), [
      "studentstack", "ulpf", "payment-gateway-checker", "legalmind",
    ]);
    for (const project of projectsConfig) {
      const details = getProjectCaseStudy(project.id);
      assert.ok(details?.features?.length);
      assert.equal(project.image, "");
      assert.deepEqual(resolveProjectLinks(project, details), { githubUrl: undefined, liveUrl: undefined });
    }
  });

  it("does not infer that an unknown deployment is not deployed", () => {
    for (const project of getPortfolioKnowledgeBase().projects) {
      assert.equal(project.deploymentStatus, undefined);
    }
  });
});
