import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import groups from "../content/portfolioGroups.js";
import { EXPERIENCE } from "../content/siteContent.js";

test("every experience has a work category and a visible date range", () => {
  for (const experience of EXPERIENCE) {
    assert.ok(["Software Engineering", "Data Science"].includes(experience.workCategory), experience.company);
    assert.ok(experience.period.includes(" – "), experience.company);
  }
});

test("portfolio groups contain each project once with evidence and a local image", () => {
  const [featured, ...categories] = groups;
  assert.equal(featured.projects.length, 3);
  assert.deepEqual(categories.map(group => group.title), ["Software Engineering", "Data Science", "Quant", "Creative Coding"]);
  const projects = groups.flatMap(group => group.projects);
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length);
  assert.ok(projects.length > featured.projects.length);
  for (const project of projects) {
    assert.ok(project.problem && project.summary, project.title);
    assert.deepEqual(project.sections.map(section => section.label), [
      "What I built", "Architecture and trade-offs", "Results and scope",
    ]);
    assert.ok(project.links.some(link => link.label === "GitHub"), project.title);
    assert.ok(existsSync(new URL(`../../public${project.cover.image}`, import.meta.url)), project.title);
  }
});
