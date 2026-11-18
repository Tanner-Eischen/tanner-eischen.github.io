"""Render labelled evidence summaries, not application screenshots.

The immutable November 18 supplied review is the data source. No training,
browser execution or model trials happen in this script.
"""
from pathlib import Path
from html import escape
import json

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "assets/evidence/portfolio-review-2026-11-18.json").read_text())
INK, MUTED, PAPER, GOLD, GREEN = "#17140d", "#5c5648", "#fffdf5", "#f5cf3d", "#32654c"


def text(x, y, value, size=26, fill=INK, weight=400):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" font-weight="{weight}">{escape(str(value))}</text>'


def rect(x, y, w, h, fill):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" rx="4" />'


def save(name, title, subtitle, body, note):
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="620" viewBox="0 0 1200 620" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(subtitle+" "+note)}</desc><rect width="1200" height="620" fill="{PAPER}"/><g font-family="Arial, sans-serif">'
    svg += text(48, 54, "EVIDENCE / NOVEMBER 18, 2026 REVIEW", 19, MUTED, 600)
    svg += text(48, 105, title, 38, INK, 700) + text(48, 145, subtitle, 23, MUTED)
    svg += body + text(48, 572, note, 21, MUTED)
    svg += text(48, 603, "Summary of recorded results · not an application screenshot or a new experiment", 17, MUTED) + "</g></svg>"
    path = ROOT / "assets/images" / name
    path.write_text(svg + "\n", encoding="utf-8")
    print(path.name)


m = DATA["projects"]["geosteering"]["metrics"]
body = ""
for i, (label, key, color) in enumerate([
    ("Guided", "guided_mean_in_zone_pct", GREEN),
    ("Offset plan", "offset_mean_in_zone_pct", GOLD),
    ("HOLD", "hold_mean_in_zone_pct", "#c8c0a9"),
]):
    y = 205 + i * 94
    value = m[key]
    body += text(48, y + 34, label, 27, INK, 600)
    body += rect(250, y, value * 8, 48, color)
    body += text(265 + value * 8, y + 34, f"{value:.2f}%", 27, INK, 700)
body += text(48, 525, f"Worst guided trial: {m['guided_worst_in_zone_pct']:.2f}% in-zone", 26, INK, 600)
save("portfolio-geosteering-study.svg", "A broader synthetic steering comparison", "Mean in-zone placement · 120 evaluation strategy trials · 8 configurations × 5 seeds", body, "Controlled synthetic evaluation. Real-field performance remains unvalidated.")

m = DATA["projects"]["roof-segmentation"]["metrics"]
body = text(48, 202, "MODEL", 19, MUTED, 600) + text(550, 202, "VALIDATION IoU", 19, MUTED, 600) + text(820, 202, "REUSED-TEST IoU", 19, MUTED, 600)
for i, model in enumerate(m["models"]):
    y = 242 + i * 72
    body += text(48, y, model["name"], 25, INK, 600)
    body += rect(550, y - 25, model["validation_iou"] * 200, 28, GOLD) + text(755, y, f"{model['validation_iou']:.4f}", 22)
    body += rect(900, y - 25, model["reused_test_iou"] * 170, 28, GREEN) + text(1060, y, f"{model['reused_test_iou']:.4f}", 22)
body += text(48, 456, "False-positive pixels on 685 empty tiles", 25, INK, 600)
for i, model in enumerate(m["models"]):
    x = 48 + i * 380
    body += text(x, 494, model["name"], 20, MUTED) + text(x, 531, f"{model['empty_false_positive_pixels']:,}", 30, INK, 700)
save("portfolio-roof-study.svg", "Validation rank does not tell the whole story", "1,036 validation tiles / 2,416 reused-test tiles · one seed per model", body, "Post-hoc background diagnosis. Reused-test results are not a new independent holdout.")

body = ""
for i, (title, desc) in enumerate([("Author", "Define task & reference"), ("Solver", "Attempt frozen task"), ("Independent grader", "Check protected criteria")]):
    x = 48 + i * 382
    body += rect(x, 192, 340, 112, "#f4edcf") + text(x + 20, 235, title, 28, INK, 700) + text(x + 20, 278, desc, 21, MUTED)
    if i < 2: body += text(x + 348, 257, "→", 28)
body += rect(48, 350, 1104 * 14 / 24, 65, GREEN) + rect(48 + 1104 * 14 / 24, 350, 1104 * 10 / 24, 65, GOLD)
body += text(70, 394, "14 passes", 30, "#ffffff", 700) + text(720, 394, "10 budget stops", 30, INK, 700)
body += text(48, 475, "24 trials · 4 models × 3 task templates × 2 repeats", 27, INK, 600)
body += text(48, 520, "Provider requests are not independent trials. Incomplete runs remain distinct.", 23, MUTED)
save("portfolio-harborforge-study.svg", "Independent evaluation, visible outcomes", "Historical public calibration · new task-development design is separately implemented", body, "The new 54-cell narrative is author-reported; live difficulty improvement is not established.")

body = ""
for i, label in enumerate(["Prompt A", "Prompt B"]):
    x = 48 + i * 560
    body += rect(x, 185, 535, 130, "#f4edcf") + text(x + 24, 225, label, 25, MUTED, 600)
    body += text(x + 24, 280, "32 / 32 final trials pass", 34, INK, 700)
body += text(48, 360, "PRODUCTION CHECKER · SYNTHETIC COUNTEREXAMPLES", 21, MUTED, 600)
for y, label, outcome in [(404, "Portfolio total $30,000", "Accepted · correct"), (454, "Unsupported value $999", "Rejected · correct"), (504, "Stock price $180 as portfolio total", "Accepted · unresolved bug")]:
    body += text(48, y, label, 25) + text(680, y, outcome, 25, INK, 600)
save("portfolio-ghostfolio-study.svg", "Equal final scores. An open attribution bug.", "64 model trials / 20 synthetic scenarios · controlled benchmark ≠ production verifier", body, "No measured accuracy advantage. Numeric membership does not establish the correct field.")

body = ""
for i, (label, result, color) in enumerate([
    ("Task completes + all explicit expectations pass", "PASS / exit 0", GREEN),
    ("Task completes + expected outcome is absent", "FAIL / exit 1", "#8b3430"),
    ("Task completes + no expectations supplied", "UNVERIFIED / exit 1", "#6c5620"),
]):
    y = 200 + i * 100
    body += rect(48, y, 1104, 76, "#f4edcf") + text(68, y + 47, label, 25) + text(820, y + 47, result, 24, color, 700)
body += text(48, 530, "Executed actions → recorded events → generated Playwright test", 26, INK, 600)
save("portfolio-nlwebagent-outcomes.svg", "Task completion is not a verified outcome", "Implemented CLI contract · explicit postconditions determine test status", body, "176 browser-free regression tests in the review; arbitrary-site model success is unmeasured.")
