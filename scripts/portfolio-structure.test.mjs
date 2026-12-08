import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
  decodeAttribute,
  discoverPages,
  pageUrl,
  parseHtml,
} from "./site-files.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { projects } = JSON.parse(
  readFileSync(resolve(root, "content/projects.json"), "utf8"),
);
const { placements } = JSON.parse(
  readFileSync(resolve(root, "content/placements.json"), "utf8"),
);
const text = (value) => decodeAttribute(value).replace(/\s+/g, " ").trim();
const document = (page) => parseHtml(readFileSync(resolve(root, page), "utf8"));
const attr = (node, name) =>
  decodeAttribute(node.getAttributeValue(name) ?? "");
const paths = (nodes, page) =>
  nodes.map((node) => {
    const url = new URL(attr(node, "href"), pageUrl(page));
    return `${url.pathname}${url.hash}`;
  });

// This is the approved editorial order, independently specified in PDF pages 3-6.
const expectedPlacements = {
  "index.html": [
    "harborforge",
    "marshab",
    "parametric-modeller",
    "geosteering",
    "roof-segmentation",
    "ghostfolio-agent",
  ],
  "for/geoscience/index.html": ["marshab", "geosteering", "roof-segmentation"],
  "for/ai-evaluation/index.html": [
    "harborforge",
    "nlwebagent",
    "ghostfolio-agent",
    "roof-segmentation",
  ],
  "for/software/index.html": [
    "parametric-modeller",
    "marshab",
    "nlwebagent",
    "ghostfolio-agent",
  ],
};
const caseIds = [
  "geosteering",
  "roof-segmentation",
  "marshab",
  "harborforge",
  "parametric-modeller",
  "ghostfolio-agent",
  "nlwebagent",
  "legacylens",
  "adversarial-correctness",
];
const expectedPages = [
  ...Object.keys(expectedPlacements),
  ...caseIds.map((id) => `case-studies/${id}.html`),
].sort();
const focusPaths = [
  "/for/geoscience/",
  "/for/ai-evaluation/",
  "/for/software/",
];

test("the published page inventory preserves nine endpoints and adds exactly four", () => {
  assert.deepEqual(discoverPages(root), expectedPages);
  assert.equal(expectedPages.length, 13);
});

test("all four collections retain the prescribed 17-card placement order", () => {
  let count = 0;
  for (const [page, expected] of Object.entries(expectedPlacements)) {
    const cards = document(page).querySelectorAll(".project-card");
    assert.deepEqual(
      cards.map((card) => attr(card, "data-project")),
      expected,
      page,
    );
    count += cards.length;
  }
  assert.equal(count, 17);
});

test("every placement preserves the shared facts, bounded actions and real image", () => {
  for (const [page, expected] of Object.entries(expectedPlacements)) {
    const cards = document(page).querySelectorAll(".project-card");
    cards.forEach((card, index) => {
      const id = expected[index];
      const project = projects.find((record) => record.id === id);
      assert.ok(project, `${page}: missing metadata for ${id}`);
      const context = `${page}: ${id}`;
      assert.equal(
        text(card.querySelector("h3").textContent),
        project.title,
        context,
      );
      const intro = placements[page][index].relevance ?? project.short_summary;
      assert.equal(
        text(card.querySelector(".project-intro").textContent),
        intro,
        context,
      );
      assert.equal(
        text(card.querySelector(".project-result").textContent),
        project.card.evidence_line,
        context,
      );
      assert.equal(
        text(card.querySelector(".project-scope").textContent),
        project.card.scope_line,
        context,
      );
      const image = card.querySelector("img");
      assert.ok(image, `${context}: image missing`);
      assert.equal(attr(image, "src"), `/${project.image.path}`, context);
      assert.equal(attr(image, "alt"), project.image.alt, context);
      assert.ok(
        project.image.alt.trim().length > 10,
        `${context}: meaningful alt text`,
      );
      assert.equal(Number(attr(image, "width")), project.image.width, context);
      assert.equal(
        Number(attr(image, "height")),
        project.image.height,
        context,
      );
      assert.ok(
        Number(attr(image, "width")) > 0 && Number(attr(image, "height")) > 0,
        context,
      );
      assert.ok(
        existsSync(resolve(root, project.image.path)),
        `${context}: image file missing`,
      );
      const actions = card.querySelectorAll("a[href]");
      assert.ok(
        actions.length > 0 && actions.length <= 2,
        `${context}: at most two actions`,
      );
      assert.deepEqual(
        actions.map((action) => ({
          label: text(action.textContent),
          url: attr(action, "href"),
        })),
        project.card.actions,
        context,
      );
      assert.ok(
        actions.some(
          (action) => attr(action, "href") === `/case-studies/${id}.html`,
        ),
        `${context}: permanent case URL`,
      );
      const tags = card.querySelectorAll(".tag-list li");
      assert.ok(tags.length <= 3, `${context}: at most three tags`);
      assert.ok(
        project.pages.includes(page),
        `${context}: placement absent from metadata`,
      );
    });
  }
});

test("NLWebAgent is a homepage discovery link without becoming a seventh full card", () => {
  const home = document("index.html");
  assert.equal(
    home.querySelectorAll('.project-card[data-project="nlwebagent"]').length,
    0,
  );
  assert.ok(
    home
      .querySelectorAll('a[href="/case-studies/nlwebagent.html"]')
      .some(
        (a) =>
          text(a.textContent) === "NLWebAgent browser testing",
      ),
  );
});

test("the homepage has focus and experience before projects, with all six experience entries", () => {
  const home = document("index.html");
  assert.deepEqual(
    home
      .querySelectorAll("main > section")
      .map((section) => attr(section, "id")),
    ["top", "focus", "experience", "work", "background", "contact"],
  );
  const experience = text(home.querySelector("#experience").textContent);
  for (const name of [
    "AECOM",
    "Snorkel AI",
    "Hack the Gap",
    "UT Austin",
    "Gauntlet AI",
    "StudyPoint",
  ]) {
    assert.ok(experience.includes(name), `Missing experience: ${name}`);
  }
  assert.equal(home.querySelectorAll("#focus .focus-tile").length, 3);
  assert.equal(home.querySelectorAll("#approach").length, 0);
});

test("focus pages lead with the experience appropriate to their audience", () => {
  const leaders = {
    "for/geoscience/index.html": "AECOM",
    "for/ai-evaluation/index.html": "Snorkel AI",
    "for/software/index.html": "Hack the Gap",
  };
  for (const [page, leader] of Object.entries(leaders)) {
    const doc = document(page);
    assert.ok(
      text(
        doc.querySelector("#experience .experience-item").textContent,
      ).includes(leader),
      page,
    );
    const sections = doc
      .querySelectorAll("main > section")
      .map((section) => attr(section, "id"));
    assert.ok(sections.indexOf("experience") < sections.indexOf("work"), page);
  }
});

test("every route has an explicit canonical, meaningful metadata and one main heading", () => {
  for (const page of expectedPages) {
    const doc = document(page);
    const canonical = doc.querySelectorAll('link[rel="canonical"]');
    assert.equal(canonical.length, 1, page);
    assert.equal(attr(canonical[0], "href"), pageUrl(page), page);
    assert.ok(text(doc.querySelector("title").textContent).length > 15, page);
    assert.ok(
      attr(doc.querySelector('meta[name="description"]'), "content").length >
        40,
      page,
    );
    assert.equal(doc.querySelectorAll("h1").length, 1, page);
    assert.equal(doc.querySelectorAll("main#main").length, 1, page);
    assert.equal(attr(doc.querySelector("main#main"), "tabindex"), "-1", page);
    assert.equal(attr(doc.querySelector(".skip-link"), "href"), "#main", page);
  }
});

test("deep routes provide explicit home, focus, contact and actual resume navigation", () => {
  assert.ok(existsSync(resolve(root, "assets/resume.pdf")));
  for (const page of expectedPages) {
    const doc = document(page);
    const navigation = doc.querySelector(
      page.startsWith("case-studies/") ? ".case-nav" : ".site-header",
    );
    const links = paths(navigation.querySelectorAll("a[href]"), page);
    assert.ok(links.includes("/"), `${page}: Home`);
    assert.ok(links.includes("/assets/resume.pdf"), `${page}: actual resume`);
    assert.ok(
      links.some((path) => path.endsWith("#contact")),
      `${page}: Contact`,
    );
    if (page !== "index.html") {
      for (const focus of focusPaths.filter(
        (path) => path !== new URL(pageUrl(page)).pathname,
      )) {
        assert.ok(links.includes(focus), `${page}: ${focus}`);
      }
    }
    if (page.startsWith("case-studies/"))
      assert.ok(links.includes("/#work"), `${page}: selected projects`);
    assert.ok(
      !doc
        .querySelectorAll("a[href]")
        .some((a) =>
          /^(?:javascript:|file:)|history\.back/i.test(attr(a, "href")),
        ),
      `${page}: explicit navigation only`,
    );
  }
});
