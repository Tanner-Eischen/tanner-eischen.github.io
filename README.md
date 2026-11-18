# Tanner Eischen Portfolio

[![Portfolio checks and deployment](https://github.com/Tanner-Eischen/tanner-eischen.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/Tanner-Eischen/tanner-eischen.github.io/actions/workflows/pages.yml)

Source for [tanner-eischen.github.io](https://tanner-eischen.github.io): geoscience, scientific software and AI evaluation, with professional experience, inspectable project outputs and explicit evidence limits.

## Pages and project organization

The static site contains **13 pages**: one homepage, three focus pages and nine permanent case studies. Seven projects appear in the shared project metadata; six are featured on the homepage. NLWebAgent appears as a homepage discovery link and as a full card on two focus pages. LegacyLens and Adversarial Correctness retain their secondary case-study endpoints.

| Page                                                                                   | Experience first                                               | Full project cards, in order                                                                              |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [Home](https://tanner-eischen.github.io/)                                              | AECOM, Snorkel, Hack the Gap, UT Austin, Gauntlet and teaching | HarborForge, MarsHab / MarsGIS, Parametric Modeller, GeoSteering, Building Segmentation, Ghostfolio Agent |
| [Geoscience and fieldwork](https://tanner-eischen.github.io/for/geoscience/)           | AECOM and UT research                                          | MarsHab / MarsGIS, GeoSteering, Building Segmentation                                                     |
| [AI evaluation and QA](https://tanner-eischen.github.io/for/ai-evaluation/)            | Snorkel AI                                                     | HarborForge, NLWebAgent, Ghostfolio Agent, Building Segmentation                                          |
| [Software, implementation and support](https://tanner-eischen.github.io/for/software/) | Hack the Gap and technical teaching                            | Parametric Modeller, MarsHab / MarsGIS, NLWebAgent, Ghostfolio Agent                                      |

These are 17 full card placements across four collection pages. Focus pages change the introduction and relevance, not the shared project facts or permanent case URL. There is no visitor detection or hidden automatic filtering.

The site uses semantic HTML, modern CSS and plain JavaScript. Navigation supports keyboard focus, reduced motion and progressive enhancement. The mobile navigation remains visible until its JavaScript enhancement initializes. No framework or runtime rendering is required.

## Edit and run locally

```bash
npm ci
npm run dev
```

The development server serves the checkout at `http://localhost:8080`. To inspect the deployable artifact instead, run `npm run build` and serve `dist/`.

Shared project title, description, evidence line, scope, image and actions live in `content/projects.json`. `content/placements.json` stores the page-specific order and relevance sentences. After editing either file:

```bash
npm run cards
npm run format
npm run check
```

`npm run cards` regenerates only the marked card regions in the homepage and focus pages. Edit surrounding page content directly. `npm run check:cards` detects stale generated card HTML; it also runs before each build. The output remains fully static and readable without JavaScript.

## Verify

```bash
npm run check
npm run check:release
```

The check suite discovers all public pages, including nested `for/` routes. It validates formatting, shared cards, landmarks, metadata, image declarations, links, fragments, downloads, CSS imports, JavaScript syntax, claims/project schemas, evidence hashes and the original WHU per-image count aggregation. Portfolio contract tests enforce all 13 routes, the 17-card order and shared facts, experience emphasis, navigation, canonicals and actual resume links.

Negative tests cover unsupported metrics, changed evidence, held credentials, private source links, missing resources, nested routes, traversal and filesystem junctions. Python's standard-library HTTP server then serves the built artifact over loopback to verify each resource's bytes and Content-Length, trailing-slash routes, unknown-route 404 behavior, manifest fingerprint, exact file inventory, sitemap/robots and the conservative 1.5 MB home-resource budget. These checks reject a soft-200 homepage fallback or server error for an unknown page.

```bash
npm run check:http -- --report docs/implementation/verification/new-http-proof.json
```

Choose a new path for each saved report: evidence cannot be overwritten, and reports must remain outside the validated artifact. Python 3.10+ is sufficient without third-party Python packages; CI selects Python 3.12. CLI checks do not establish browser layout, keyboard interaction, accessibility conformance or application behavior. Browser receipts must identify the specific portfolio build they tested.

Publication readiness additionally requires hash-bound asset-review and interactive-verification evidence and the owner's release instruction in `content/release-review.json`. The GitHub Pages workflow runs checks and readiness gates before uploading `dist/`. A local build or historical browser receipt does not establish successful deployment of a new revision.

```bash
npm run check:external
```

This optional CLI HTTP check records accessible, authentication-required, definitely-missing and inconclusive outcomes separately in a dated JSON report. Timeouts, rate limits and a sleeping demo are not permanent-outage evidence. An accessible source URL is not proof of the linked application's behavior or the correctness of its contents.

## Evidence, resume and implementation record

The [November 18 implementation specification](docs/implementation/portfolio-update-2026-11-18.md) retains every portfolio section, detailed case requirement, role-routing recommendation, resume alignment step, priority and acceptance item from the supplied plan. Individual project-repository repairs and optional project enhancements are explicitly deferred.

The complete extracted 23-page review, including source URLs, is retained in `content/review-source-2026-11-18.txt`. `assets/evidence/portfolio-review-2026-11-18.json` binds its source hashes and records the seven reviewed revisions, numerical results, denominators and limits. Its status is `reported_by_supplied_review`; it does not turn the supplied review's experiments into fresh executions during this site update.

`content/claims.json` binds rendered wording to hash-checked evidence. Career entries trace to the supplied resume and remain self-reported experience. `content/projects.json` keeps current reviewed code revisions separate from the frozen experiment identities documented in each case. Source inspection, published experiments, local tests, CI and publicly deployed behavior remain distinct facts.

The shared [general resume](assets/resume.pdf) is updated for the broad portfolio introduction and the reviewed project claims, preserving supported experience, dates, titles and credentials. All pages link this actual PDF. Targeted geoscience, AI/QA and software/support resume variants remain optional; no nonexistent variant buttons are advertised.

Historical scientific packets remain bound by `content/handoffs.json` and their original SHA256 values. The November 1 browser receipts, November 5 card review and November 6 CAD acceptance describe those dated releases. They are useful historical evidence, not acceptance for the November 18 portfolio or the latest underlying applications. In particular, portfolio browser checks do not certify project workflows, model success or scientific field performance.

Historical records:

- [Wave 1 handoff](docs/implementation/WAVE1_HANDOFF_2026-11-01.md)
- [Continuation handoff](docs/implementation/CONTINUATION_HANDOFF_2026-11-01.md)
- [Wave 2 release](docs/implementation/WAVE2_RELEASE_2026-11-01.md)
- [November 5 card review](docs/implementation/PROJECT_CARD_REVIEW_2026-11-05.md)
- `reports/browser-acceptance-2026-11-01/` and `reports/parametric-polish-2026-11-06/`

## Structure

```text
.
|-- assets/              # Resume, portrait, result visuals and downloadable evidence
|-- case-studies/        # Nine permanent project case pages
|-- for/                 # Geoscience, AI/QA and software/support focus pages
|-- content/             # Shared projects/placements, claims, provenance and release review
|-- css/style.css        # Visual system and responsive behavior
|-- js/custom.js         # Accessible navigation and progressive enhancement
|-- scripts/             # Card generation, build and verification
|-- docs/implementation/ # Requirements traceability and dated handoffs
|-- reports/             # Dated verification receipts, outside the published artifact
|-- index.html           # Broad homepage and six featured cards
|-- .github/workflows/   # Quality gates and GitHub Pages deployment
```

Only discovered pages and referenced public assets enter `dist/`. Hidden files, source/configuration directories and verification reports stay outside the site unless explicitly published as an allowed asset. The build generates sitemap, robots metadata and a hash-bound manifest for the portfolio artifact; project evidence retains its own provenance.

## License

Portfolio content and personal assets are © Tanner Eischen. Source code may be reused with attribution.
