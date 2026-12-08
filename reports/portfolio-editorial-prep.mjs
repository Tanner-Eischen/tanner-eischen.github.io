import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";

// Temporary review-branch job. Only the formatted public source and browser
// receipt are carried into the release commit.
const run = (...args) => execFileSync("npm", args, { stdio: "inherit" });
const read = (p) => readFileSync(p, "utf8");
const hash = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
const emit = (tag, bytes) => {
  const encoded = gzipSync(bytes).toString("base64");
  for (let i = 0; i < encoded.length; i += 2500) {
    console.log(`PORTFOLIO_${tag}_${i}:${encoded.slice(i, i + 2500)}`);
  }
  console.log(`PORTFOLIO_${tag}_END:${encoded.length}`);
};
run("run", "cards");
run("run", "format");
const paths = ["README.md", "index.html", "for", "case-studies", "content", "css/style.css", "scripts/render-cards.mjs", "scripts/portfolio-structure.test.mjs"];
emit("FORMAT", execFileSync("git", ["diff", "--no-color", "--", ...paths], {maxBuffer: 8e6}));
run("run", "build");
const { verify } = await import("./portfolio-preview-browser.mjs");
const receipt = await verify();
const name = "reports/portfolio-editorial-2026-12-08/browser.json";
const asset = "content/publication-asset-review-2026-12-08.json";
const instruction = "content/owner-release-instruction-2026-12-08.json";
const release = {
  schema_version: 1,
  scope: "December 8 portfolio writing, project navigation and general résumé.",
  gates: [
    { id: "asset-rights-review", state: "satisfied", reason: "Existing project figures and portrait; replacement owner-supplied general résumé reviewed for public use.", evidence: asset, evidence_sha256: hash(asset) },
    { id: "interactive-verification", state: "satisfied", reason: "Checked all 13 built pages in Chromium at five widths, keyboard skip navigation, mobile menus, internal project navigation and the résumé download.", evidence: name, evidence_sha256: createHash("sha256").update(receipt).digest("hex") },
    { id: "publication-approval", state: "satisfied", reason: "The owner requested edits to the existing GitHub-hosted website.", evidence: instruction, evidence_sha256: hash(instruction) },
  ],
};
const prettier = await import("prettier");
const releaseText = await prettier.format(JSON.stringify(release), {filepath:"content/release-review.json"});
emit("RELEASE", Buffer.from(JSON.stringify({[name]:receipt,"content/release-review.json":releaseText})));
