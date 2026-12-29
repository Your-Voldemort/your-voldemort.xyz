import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parse } from "parse5";

const base = process.env.PORTFOLIO_TEST_URL ?? "http://localhost:3000";

async function page(path) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200);
  return parse(await response.text());
}

function nodes(node) {
  return [node, ...(node.childNodes ?? []).flatMap(nodes)];
}

function text(node) {
  return nodes(node).map((item) => item.value ?? "").join(" ");
}

describe("rendered resume portfolio", () => {
  it("shows resume education and roles without invented links, logos or a grade", async () => {
    const document = await page("/");
    const all = nodes(document);
    const content = text(document);
    for (const expected of ["Shrey Tripathi", "Katagoge", "Goel Institute of Technology and Management", "Major Certification in Artificial Intelligence"]) {
      assert.ok(content.includes(expected), expected);
    }
    assert.doesNotMatch(content, /CGPA|MindBrain Innovation/);
    const links = all.filter((node) => node.tagName === "a");
    assert.ok(!links.some((node) => /mindbrain|sololearn/.test(node.attrs.find((attr) => attr.name === "href")?.value ?? "")));
    assert.ok(!all.some((node) => node.tagName === "img" && /Trident|Katagoge logo/.test(node.attrs.find((attr) => attr.name === "alt")?.value ?? "")));
  });

  it("shows each project summary without unrelated visuals or external project controls", async () => {
    for (const id of ["studentstack", "ulpf", "payment-gateway-checker", "legalmind"]) {
      const document = await page(`/project/${id}`);
      const content = text(document);
      assert.ok(content.includes("Key features"), id);
      assert.doesNotMatch(content, /Architecture diagram pending|Live preview|GitHub repository|AstraDB/);
    }
  });
});
