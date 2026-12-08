import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { format, resolveConfig } from "prettier";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { projects } = JSON.parse(
  readFileSync(resolve(root, "content/projects.json"), "utf8"),
);
const { placements } = JSON.parse(
  readFileSync(resolve(root, "content/placements.json"), "utf8"),
);
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

export function renderCard(project, relevance) {
  const { card, image } = project;
  return `<article class="project-card" data-project="${escape(project.id)}">
    <h3>${escape(project.title)}</h3>
    <p class="project-intro">${escape(relevance ?? project.short_summary)}</p>
    <img class="project-preview" src="/${escape(image.path)}" width="${image.width}" height="${image.height}" loading="lazy" alt="${escape(image.alt)}" />
    <p><span class="project-result">${escape(card.evidence_line)}</span> <span class="project-scope">${escape(card.scope_line)}</span></p>
    <ul class="tag-list" aria-label="Technologies">${card.tags.map((tag) => `<li>${escape(tag)}</li>`).join("")}</ul>
    <div class="project-actions">${card.actions.map((action) => `<a class="project-link" href="${escape(action.url)}">${escape(action.label)}</a>`).join("")}</div>
  </article>`;
}

let stale = false;
for (const [page, cards] of Object.entries(placements)) {
  const path = resolve(root, page);
  const before = readFileSync(path, "utf8");
  const marker =
    /<!-- project-cards:start -->[\s\S]*?<!-- project-cards:end -->/;
  if (!marker.test(before)) throw new Error(`Missing card markers: ${page}`);
  const html = cards
    .map((entry) => {
      const project = projects.find((p) => p.id === entry.id);
      if (!project) throw new Error(`Unknown project ${entry.id}`);
      return renderCard(project, entry.relevance);
    })
    .join("\n");
  const after = await format(
    before.replace(
      marker,
      `<!-- project-cards:start -->\n${html}\n<!-- project-cards:end -->`,
    ),
    { ...(await resolveConfig(path)), filepath: path },
  );
  if (before !== after) {
    if (process.argv.includes("--write")) writeFileSync(path, after);
    else {
      console.error(
        `Shared project cards are stale: ${page}; run npm run cards`,
      );
      stale = true;
    }
  }
}
if (stale) process.exitCode = 1;
else
  console.log(
    `Shared cards agree across ${Object.keys(placements).length} pages.`,
  );
