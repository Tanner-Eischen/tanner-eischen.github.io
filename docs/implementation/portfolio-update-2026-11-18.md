# Portfolio update: November 18, 2026

## Scope and source of requirements

The owner requested implementation of the portfolio portions of **Portfolio Update and Repository Review, November 18, 2026**, retaining all sections and implementation steps. Individual project-repository edits are explicitly deferred. The supplied document is a specification and evidence source, not authority to perform its unrelated repository repairs, provider calls, account actions or job applications.

The complete 23-page extracted source, including annotation URLs, is retained in `content/review-source-2026-11-18.txt`. The original PDF hash and extracted-text hash are in `assets/evidence/portfolio-review-2026-11-18.json`. Some accented characters and arrows were already encoded as replacement glyphs in PDF extraction; numeric data, URLs and headings have been independently transcribed into the structured review record. The JSON is labelled `reported_by_supplied_review`: its reported test counts and experiments are not new executions by the portfolio implementation.

Use the source transcription for exact proposed copy; use this document for scope, traceability and acceptance. None of the acceptance items below is a claim of completion without the final build/browser/deployment receipt.

## Site organization and all required routes (pages 1-7)

Keep one broad homepage, three focus pages and one permanent case URL per project. Retain the existing static HTML/CSS/JavaScript stack. Do not infer employers, track visitors, automatically filter content or create duplicate project cases.

| Route | Required treatment |
| --- | --- |
| `/` | Refresh broad introduction, focus choices, experience, six cards, background and contact |
| `/for/geoscience/` | New geoscience and fieldwork page |
| `/for/ai-evaluation/` | New AI evaluation and QA page |
| `/for/software/` | New software, implementation and support page |
| `/case-studies/geosteering.html` | Refresh existing scientific workflow case |
| `/case-studies/roof-segmentation.html` | Refresh existing building-segmentation case |
| `/case-studies/marshab.html` | Refresh existing MarsHab / MarsGIS case |
| `/case-studies/harborforge.html` | Refresh existing evaluation case |
| `/case-studies/parametric-modeller.html` | Refresh existing frame and manufacturing-output case |
| `/case-studies/ghostfolio-agent.html` | Replace unsupported verification claims and refresh evaluation case |
| `/case-studies/nlwebagent.html` | Create browser-testing case |
| `/case-studies/legacylens.html` | Retain secondary endpoint and state source/release boundary |
| `/case-studies/adversarial-correctness.html` | Retain secondary endpoint and state code-access boundary |

### Homepage, in order (page 3)

1. Header: Tanner Eischen / Home; Focus; Experience; Projects; Resume; Contact. Section links scroll on the homepage; Resume opens the real PDF.
2. Introduction: **Geoscience, scientific software and AI evaluation**. Explain building/testing tools for scientific data and technical workflows, with environmental geology at AECOM, marine geophysics research, full-stack development and AI evaluation. Buttons: View resume; Explore selected projects.
3. Choose a focus: three clickable tiles, each with its supplied title, explanatory sentence and View this focus link. Tiles open routes and do not hide the homepage projects.
4. Selected experience: AECOM, Snorkel AI, Hack the Gap, UT Austin, Gauntlet AI and teaching. This is relevance-based rather than a dated employment timeline; preserve formal titles and dates in the resume.
5. Selected projects: HarborForge; MarsHab / MarsGIS; Parametric Modeller; GeoSteering; Building Segmentation; Ghostfolio Agent. Two columns on desktop and one on mobile. Below: Also explore NLWebAgent browser testing.
6. Background and contact: education, grouped skills, credentials, email, LinkedIn and resume. Consolidate the old competing technical-focus section.

Focus tiles retain the supplied scope: geoscience covers environmental geology, GIS, scientific data and field/lab work; AI/QA covers benchmark design, model evaluation, browser tests and failure analysis; software covers development, integrations, troubleshooting and technical training.

### Geoscience and fieldwork, in order (page 4)

- Headline: Environmental geology, geospatial data and scientific problem-solving. Introduction connects field observations, data quality and reporting to inspectable software.
- Relevant experience first: AECOM Geologist, oversight for 25+ wells/borings and groundwater, geospatial and hydrogeologic analyses for 6+ reports; then UT Institute for Geophysics, Python/Jupyter 3D seismic QC, visualization and interpretation.
- Field, lab and technical operations: documented procedures, checking observations, troubleshooting and reporting; teaching supports explaining procedures. Do not infer specific instruments, licenses or certifications from projects.
- Three full cards: MarsHab / MarsGIS; GeoSteering; Building Segmentation. Their respective relevance sentences cover geospatial coordinate/unit handling and outputs; geological interpretation and constrained decisions; imagery QA and model failure.
- Methods and communication: source identity, units, missing data, reproducible calculations and technical reporting; links to software and AI/QA.
- Education, actual resume and contact; credential wording must agree with the resume.

### AI evaluation and QA, in order (page 5)

- Headline: Evaluation systems that make failures inspectable. Introduction covers tasks, reference solutions, rubrics, deterministic checks and reasoning/reproducibility defects.
- Relevant experience first: Snorkel AI Expert Contributor & Reviewer, 50+ authored tasks and 100+ identified defects in the stated Terminal Bench/Reasoning Bench work. Follow with UT experimental design/scientific validation and Gauntlet application development.
- What I evaluate: requirements into executable checks; references separate from systems under test; failure investigation and measurement boundaries.
- Four cards: HarborForge; NLWebAgent; Ghostfolio Agent; Building Segmentation. Add the supplied relevance sentences without altering shared facts or results.
- One failure in detail: completed actions with absent business outcome must fail an explicit NLWebAgent assertion. Link the full case. Do not invent a screenshot or claim all natural-language judgments are independently reliable.
- Role connection: model evaluation, benchmark engineering, software QA, test automation, scientific review and technical subject-matter work. Teaching supports rubric explanation. Include resume/contact.
- Experience precedes observable outcomes and evaluation design; 24 trials, 64 trials and 176 tests are different denominators, never one portfolio total.

### Software, implementation and support, in order (page 6)

- Headline: Usable technical software with traceable results. Introduction covers Python/TypeScript applications, integrations, validation, error handling, clear workflows and teaching.
- Delivery and communication first: Hack the Gap Full-Stack Developer, 10+ features/API integrations across internal products and three client projects; an Explaining technical work block from StudyPoint/AirTutors; then relevant Gauntlet/research experience.
- Implementation and support: understand tasks, validate inputs, reproduce failures, diagnose integrations and document resolutions. Do not infer vendor-specific deployment experience.
- Four cards: Parametric Modeller; MarsHab / MarsGIS; NLWebAgent; Ghostfolio Agent, with supplied relevance sentences about edit-to-output state, map/API contracts, explicit postconditions and typed integrations.
- Support story: CAD's new unsaved-document prompt changes the interaction contract. Explain diagnosis while preserving data-safety behavior; do not claim the acceptance repair has passed.
- Group software, testing and data skills; retain teaching; resume/contact and cross-links to geoscience and AI evaluation.

### Shared navigation and case structure (page 7)

Focus pages provide Home, other focus pages, Resume and Contact. Case pages provide Home / Selected projects and all three focus choices. All links work from a directly loaded deep route. No browser-history-dependent Back links.

Each main case retains: title/useful outcome/current visual; problem and personal contribution; one concrete workflow; measured results with denominators and source revision; failure analysis and limits; named source/study/download links; last verification/review date and separation of code revision from frozen experiment source. Historical useful details remain dated rather than silently converted into current acceptance.

## Shared cards and visuals (pages 8-10)

The four collection pages contain **17 full cards**: 6 + 3 + 4 + 4. NLWebAgent has only a small homepage discovery link, not a seventh full homepage card. Shared title, description, evidence, scope, image and case URL are stored once; focus order and relevance sentences are separate.

Each card has a meaningful image with accurate alt text and dimensions, title, supplied description, one evidence line, one scope line, at most two actions and at most three useful technology tags. Keep raw audit logs and receipts in the cases.

| Project | Evidence to lead with | Scope and visual contract |
| --- | --- | --- |
| HarborForge | Historical public calibration: 24 trials, 14 passes, 10 budget stops across three task templates | Author/solver/independent-grader workflow with real completion data; research infrastructure, no established new live difficulty improvement |
| MarsHab / MarsGIS | Three archived CTX routes agree with independent Dijkstra within 1e-6 relative cost | Actual terrain/routes/3D and export excerpt; not rover mobility/habitat safety and no fabricated elevation-profile UI |
| Parametric Modeller | Two frame variants regenerate 26 checked artifacts | Actual 18-inch/20-inch board examples, changed drawing dimensions/cut list; planar/prismatic scope, current browser acceptance needs new unsaved-work step |
| GeoSteering | 120 synthetic evaluation strategy trials: guided 85.83%, offset 39.29%, HOLD 28.34% mean in-zone | Current decision workflow and multi-scenario comparison; worst guided 37.31%, no real-field validation; historical 97.2% goes below broader study |
| Building Segmentation | Three architectures; validation/reused-test ranking reversal explained by excess background false positives | Ranking chart and empty-background breakdown; one seed/model, proposed retraining, limited transfer, NoData defect; extreme tiles labelled post-hoc |
| Ghostfolio Agent | 64 final model trials over 20 synthetic scenarios; equal final scores | Equal prompt scores, unsupported value rejected, wrong-field counterexample still accepted; single-owner prototype, no accuracy advantage, unresolved field attribution |
| NLWebAgent | Review reports 176 browser-free tests plus passing CI browser fixtures/retries | Explicit expected outcome, pass/fail JSON and generated Playwright excerpt; alpha, automated recording only, no arbitrary-site model success inference |

Button labels must describe their destination. Case-study buttons use the supplied project-specific wording; source buttons say View source on GitHub. Mars' second card action is Open Mars explorer. Downloads name the file type/results. No live-app button for CAD, Ghostfolio or NLWebAgent without a verified destination.

## Detailed case requirements and boundaries (pages 11-18)

### GeoSteering (page 11)

Explain preparation, interpretation/steering and review/export; nearby charts, unsaved versus saved markers, constrained-command preview, decision-time review and causal forks. Present 132 robustness trials as 12 development plus 120 evaluation strategy trials, eight configurations and five seeds. Show 34-trial uncertainty study separately: 30 evaluation trials, 70.89% mean center coverage for nominal 90% intervals. Show calibration's 20 pairs/18 fresh pairs, coverage 47.63% to 78.22%/79.43% with widths 16.87 to 28.62/35.11 ft. Five fixed hypotheses are not learned bias identification; median-center error does not improve; +28 API outside support remains 0/101 covered. Report the supplied review's hash, focused-test and CI limits. Keep the seed-123 example and its zero DLS violations historical and secondary. Defer golden-fixture portability and Volve onboarding repairs.

### Building Segmentation (page 12)

Show all three architecture rows with validation (1,036 tiles), reused test (2,416) and empty-background false positives (685 tiles, 179,568,640 pixels). Explain validation-best selection, 40 epochs, batch 16, one seed and prior test inspection. U-Net++ ranking reversal is supported by background errors, not proof of texture causality. Keep older CPU WHU, Vegas and Paris protocols separate. Explain 64x64 NoData counterexample: 3,840 valid square meters versus 4,096 reported, 256 invalid positives, 6.67% excess. This demonstrates a validity-mask defect, not trained-model accuracy. Defer mask repair, background training and CPU packet-replay work.

### MarsHab / MarsGIS (page 13)

Show source checksums, planetary radii/vertical references, missing-data handling, bounded processing, asynchronous routes, georeferenced outputs and independent SciPy Dijkstra comparison. Separate review-reported current health/94-file backend parity/eight archive hashes from November 1 browser acceptance. The 212.716 seconds is the comparison HTTP smoke workflow, not combined browser-session time. Preserve 12-download receipt and qualify capacity/frontend identity. Elevation samples exist in backend, but the profile UI, ready example and frontend digest are future project work.

### HarborForge (page 14)

Explain proposal/independent validation/fixed solver/reflection/lineage controller, reference and independent solvers for up to 16 binary decisions, preservation of parent requirements and preregistered matched difficulty gate. Lead with 24 historical trials; 138 requests are not trials. Label 54 cells (30 passes, 23 provider errors, one timeout, 24 unscored), 428 files and 1,268 tests author-reported because three receipt links were unavailable. No verified new difficulty improvement or schema-4 certificate. Preserve duplicate-attempt and non-atomic report failure limitations; distinguish 85 review-reported focused passes from unestablished exact-head green CI. Never present the authored repair as model-produced work.

### Parametric Modeller (page 15)

Explain Save/Discard/Cancel, recovery, document epoch/revision, pre-replacement import validation, historical transform/material metadata, transactional assemblies and explicit unsupported controls. Describe validated STL/STEP/3MF planar exports and faceted AP203 boundary. Present review-reported 1,361 tests/156 files and 26 artifacts; four-board 24x18/26x20 outer frames from 18/20-inch boards. Explain exact-head CI's unhandled Save your changes prompt without claiming repair or full acceptance. Preserve older receipt dates and distinguish local builds from built-subpath/browser delivery. No universal constraint solver, verified public preview, purchasing plan, kerf nesting or stock optimization.

### Ghostfolio Agent (page 16)

Replace all current wrong-field rejection/binding claims and image. Typed tools, owner auth, persistent verification settings and independent outcome harness are useful; the production numeric-membership checker still accepts $180 stock price as $180 portfolio total when true total is $30,000. Unsupported $999 fails; correct total passes; heuristic 95 is not calibrated confidence. Present catalogue 75 cases/131 criteria/zero empty separately from 365 focused tests. Keyless injected-fault study: 48 trials, faulty 10/24 versus corrected 24/24. Model study: 48 development plus 16 reserved trials over 20 scenarios; both prompts 24/24 development and 8/8 reserved, no accuracy gain. 185 completions are not trials; reserved fixtures were inspected. Source manifest is 76 files, 28 direct and 48 CRLF matches, dirty previous-base experiment identity. Railway removed; no current public-app implication. Repairs and new end-to-end app acceptance remain project work.

### NLWebAgent (page 17)

Build the dedicated case around a concrete outcome: successful task completion alone cannot pass without explicit expectations. Demonstrate success and absent outcome failure, exit codes, cleanup and generated test where actual evidence is available. Missing expectations are unverified/false/exit 1. Recording requires task and exports executed actions/assertions; manual recording unsupported. Authentication needs visible postcondition/domain; sensitive values export as environment references. Show review-reported 176 passes/eight deselections and CI Python 3.10/3.11/3.12 separately from any new local fixture. Put outcome/alpha scope before setup. A schematic or source-contract excerpt must be labelled as such, not as a recorded browser receipt.

### Supplementary work (page 18)

Retain LegacyLens and Adversarial Correctness routes without homepage cards. LegacyLens' later functional release is not established by current private source; do not expose private source as a public CTA. Adversarial's four controls/152 cases (unsigned 117 pass, 35 fail) are artifact evidence, not reproducible full implementation or deployment performance. Keep SocratesTutoring and PublishingStrategist out of the six-card gallery; their test-entrypoint, teaching-outcome, fixture/provenance and provider-failure work remains deferred.

## Role routing retained for applications (page 19)

Employer examples are from the supplied review, not newly checked vacancies, eligibility, pay or deadlines.

| Role family / examples | Initial destination | Evidence and qualification |
| --- | --- | --- |
| Environmental geology / Barr | Geoscience | AECOM drilling, groundwater/geospatial analysis and reports first |
| Geophysics / Terracon, Bedrock | Geoscience | AECOM and UT seismic methods; actual equipment experience separately |
| GIS / Carver County, onX | Geoscience | Mapping/data QA and MarsGIS; distinguish actual Esri/QGIS/admin experience |
| Scientific software/hydrology / LimnoTech, research | Software with geoscience link | Python, numerical/source contracts, AECOM/research context |
| Environmental software QA / EarthSoft | AI/QA or software, geoscience link | Domain context, executable checks and troubleshooting; accurate EQuIS scope |
| AI evaluation / benchmark, research, technical SME | AI/QA | Snorkel, HarborForge, NLWebAgent and controlled evaluations |
| Application development/data/QA | Software | Hack the Gap, CAD, MarsGIS, NLWebAgent, state/interfaces/tests |
| Implementation/integrations / MeridianLink, Cleo | Software | Requirements, validation, diagnosis, docs and teaching; no inferred EDI expertise |
| Lab/materials/measurement / Element, MnDOT | Geoscience | Actual research/field/lab methods; clarify calibration/materials equipment |
| Applications/field service / Nordson, Stryker | Software or geoscience by duties | Troubleshooting, measurement, communication; CAD is supporting evidence |
| Inspection/utilities / Weights & Measures, water trainee | Geoscience as supplement | Field procedures/reporting; actual eligibility/licenses in application |
| Rail/conductor/train crew / Union Pacific, CPKC | Resume first, optional homepage | Relevant work habits, field readiness and actual eligibility |
| Teaching/tutoring/technical training | Software for training; resume first for teaching | StudyPoint/AirTutors; SocratesTutoring only optional supporting work |

## Resume and first-contact alignment (page 20)

Use the existing actual `/assets/resume.pdf` on every page. Preserve supported experience quantities, formal titles, dates, and the stated PhD; do not downgrade it to doctoral research. Correct general summary to span geology, evaluation and delivery. Align Roof with the explicitly selected architecture study and denominators, remove unsupported timing shorthand; distinguish Ghostfolio's historical deployment/current availability and equal controlled scores from obsolete unbound coverage; describe NLWebAgent automated recording and assertions, not manual sessions. Preserve teaching and AECOM.

Targeted geoscience, AI/QA and software/support resume variants are optional later artifacts. Their recommended first-page emphases remain respectively AECOM/research/credentials; Snorkel/evaluation/Harbor/NL; Hack the Gap/troubleshooting/teaching. Do not add variant buttons until real checked PDFs exist.

## Implementation file map (page 21)

| File/area | Required implementation |
| --- | --- |
| `index.html` | Introduction, focus tiles, experience, ordered cards, NL discovery, consolidated background |
| `for/*/index.html` | Three complete focus pages, meaningful metadata/canonicals, shared nav and actual resume/contact |
| `case-studies/*.html` | Six refreshed cases, new NL case, two retained secondary endpoints, labelled evidence/limits |
| `scripts/site-files.mjs` | Discover `for` so builds include nested focus routes |
| `package.json` | Format/check `for/**/*.html`; keep static build and existing quality checks |
| Shared card data/template | One shared fact source; distinct placement order/relevance; static output |
| `content/projects.json` | Current reviewed revisions, readiness/evidence, NL entry, all placements; separate frozen source identity |
| `content/claims.json` | Replace stale/contradicted claims; bind numbers, scope, hashes, dates and evidence category |
| Evidence/images | Actual result visuals, accurate alt text; dated historical receipts; no fabricated browser captures |
| `css/style.css`, `js/custom.js` | Focus/cards, responsive wrapping, accessible navigation/focus and progressive enhancement |
| Resume | Accurate shared PDF; optional targeted variants remain separate |
| Build outputs | Regenerate sitemap, robots and hash manifest from discovered public graph |

## Priority and deferred work (page 22)

1. **Current scope:** correct public portfolio/resume claims, unsupported Ghostfolio image, removed live-app implication and Harbor author-reported status. Source README changes are outside this task.
2. **Current scope:** publish new organization, AECOM emphasis, shared cases, NL case/discovery and all six card refreshes.
3. **Deferred project fixes:** Ghostfolio metric/account/currency binding; Roof validity-mask propagation; Harbor duplicate-attempt accounting and atomic report generation.
4. **Deferred project acceptance:** CAD prompt and rest of browser workflow; GeoSteering reference-fixture portability; exact-head Harbor CI. Do not weaken assertions to manufacture passing status.
5. **Deferred project evidence:** tracked sanitized Harbor receipts; Ghost exact source/EOL archive; Roof replay command; Volve acquisition/import instructions. Portfolio can link existing evidence and disclose missing items.
6. **Mixed presentation scope:** the NL portfolio outcome case is in scope; any browser fixture evidence must be actual and bounded. Mars elevation-profile/ready-example implementation and CAD built-subpath/export acceptance are deferred project work.
7. **Optional later expansion:** targeted resumes, further secondary cases, background-training study and CAD purchasing summary, only where useful and supported.

## Acceptance checklist and verification boundaries (page 23)

- [x] Exactly 13 public HTML pages; all existing endpoints preserved.
- [x] Direct HTTP load of every route, including all trailing-slash focus URLs; unknown route returns 404.
- [x] Meaningful titles/descriptions/canonicals and consistent deep-route navigation.
- [x] Actual resume/contact links, image/resource paths and fragments resolve.
- [x] Six homepage cards in prescribed order; focus counts 3/4/4; 17 total shared full placements.
- [x] NL homepage discovery link; AECOM visible on home and first on geoscience; teaching visible.
- [x] Shared facts/metrics/case URLs consistent; relevance sentences do not replace evidence or scope.
- [x] Existing `npm run check:release` passes against current source; new `for` directory discovered.
- [x] Generated sitemap/robots/manifest match built artifact, checksums and complete page inventory.
- [x] New assets/download checksums verified; pinned study references and clear link labels.
- [x] Source revision, frozen experiment identity, review date and new verification are distinguished.
- [x] Desktop/tablet/mobile layout, keyboard navigation, focus, headings, contrast, alt text and button wrapping checked against current built content.
- [x] Directly loaded focus/case links checked; no silent filtering or history-dependent navigation.
- [x] Resume claims agree with site; no missing variant links, invented credentials or live demos.
- [ ] Deployment status and source/build identity verified separately from local test results.

Browser checks were initially prohibited; the owner subsequently allowed browser checks for this portfolio update. Root owns that verification. Project application browser checks remain separate from portfolio checks and are not implied by a passing portfolio review. Preserve the supplied review's historical project results and report any remaining acceptance gaps explicitly.

The current source test suite validates evidence hashes, numerical pointers, rendered claim wording, source-access metadata, archived handoffs and older WHU confusion arithmetic. The HTTP checker validates built hashes, inventory, sitemap/robots, direct/trailing-slash resource bytes and the resource budget. These do not alone establish layout, keyboard behavior, arbitrary external-link availability or project application acceptance. A dedicated missing-route 404 regression is included in this update; final receipts should be recorded after the integrated site is built.

## Implementation outcome

The static update implements all portfolio sections above, including all 17 shared-card placements, refreshed cases, the NLWebAgent case, corrected general resume, and preserved legacy URLs. The current 13-page build has 94 public files. Shared cards are generated from `content/projects.json` and `content/placements.json`; `npm run check:cards` detects drift.

Chromium checked all 13 routes at 1440, 768, 375 and 320 pixels, with no horizontal overflow, broken images or runtime errors. Keyboard menu/Escape/focus restoration, no-JavaScript navigation, an actual CSV download and resume access passed. Text contrast checks passed; these are not a full accessibility conformance audit. See `reports/portfolio-update-2026-11-18/browser-proof.json`.

The real local NLWebAgent fixture used a scripted provider with zero model calls. Both action sequences complete, but the expected-result assertion passes with exit 0 and fails with exit 1 when Search is omitted. The generated action replay was not rerun and needs explicit outcome assertions added separately; the case and resume disclose that observed limitation. No individual project repository was changed.

External checks verified all seven public source revisions and 43 of 44 linked destinations after a successful Mars retry. LinkedIn returned HTTP 999 and remains inconclusive. General resume facts and dates were retained while its project claims were corrected; targeted variants remain optional and absent.

Individual repository repairs, new model training/studies, additional application features and targeted resume variants remain deferred as requested. Final GitHub Pages deployment verification follows the source commit and is recorded separately from local checks.

### User-reported mobile correction

The first browser pass checked that the skip link was visible and functional but missed its focused-state overlap with the header. The owner identified this after initial publication. The correction places the focused link in its own flow row, temporarily unsticks the header, and makes main a native focus target. All 13 routes pass 91 focus/activation/from-scroll cases at 280, 320, 360, 375, 390, 414 and 768 px; no-JavaScript focus transfer also passes. The updated route/contrast checks share the corrected artifact fingerprint. Evidence: `reports/portfolio-update-2026-11-18/browser-proof-skip-link-fix.json`.

Future acceptance must check focused controls for actual overlap with navigation and headings, including after scrolling; visibility or lack of horizontal overflow alone is insufficient.
