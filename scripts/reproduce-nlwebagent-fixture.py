"""Record real-browser NLWebAgent CLI outcomes with a scripted, zero-call provider.

Run with NLWebAgent's Python environment:
  python reproduce-nlwebagent-fixture.py --source /path/to/NLWebAgent

The source checkout is imported read-only. Only ModelSelector is replaced; the
CLI, orchestrator, browser, assertions, cleanup and generator run unchanged.
The generated replay intentionally still asks the reader to add outcome checks.
"""

import argparse
import functools
import hashlib
import importlib.metadata
import json
import os
import shutil
import subprocess
import sys
import tempfile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def child(source, scenario, args):
    sys.path.insert(0, str(source))
    from cli.commands import record
    from cli.commands import test as test_command
    from cli.main import app

    class ScriptedSelector:
        def __init__(self):
            self.actions = iter(
                ["CLICK:#search-box", "TYPE:#search-box:${ENV:NLWA_SEARCH_QUERY}"]
                + ([] if scenario == "missing_outcome" else ["CLICK:#search-btn"])
                + ["DONE"]
            )

        async def decide_next_action_with_fallback(self, **_kwargs):
            return next(self.actions, "DONE"), "scripted_fixture_provider"

        async def close(self):
            pass

    test_command.ModelSelector = ScriptedSelector
    record.ModelSelector = ScriptedSelector
    app(args=args)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument(
        "--site", type=Path, default=Path(__file__).resolve().parents[1]
    )
    parser.add_argument("--child", choices=["complete", "missing_outcome"])
    parser.add_argument("cli_args", nargs=argparse.REMAINDER)
    args = parser.parse_args()
    source = args.source.resolve()
    if args.child:
        return child(source, args.child, args.cli_args[1:])
    site = args.site.resolve()
    script = Path(__file__).resolve()
    source_commit = subprocess.check_output(
        ["git", "rev-parse", "HEAD"], cwd=source, text=True
    ).strip()
    dirty_before = subprocess.check_output(
        ["git", "status", "--porcelain"], cwd=source, text=True
    )
    fixture_source = source / "tests/fixtures/search.html"
    evidence = site / "assets/evidence/nlwebagent-fixture-2026-11-18.json"
    spec = site / "assets/downloads/nlwebagent-example.spec.ts"
    fixture = site / "assets/downloads/nlwebagent-search-fixture.html"
    fixture.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(fixture_source, fixture)
    source_files = [
        "cli/main.py",
        "cli/commands/test.py",
        "cli/commands/record.py",
        "cli/codegen/generator.py",
        "cli/assertions/parser.py",
        "cli/assertions/evaluator.py",
        "agent/orchestrator.py",
        "browser/playwright_agent.py",
        "tests/fixtures/search.html",
    ]
    receipt = {
        "schema_version": 1,
        "verification_date": "2026-11-18",
        "source_repository": "Tanner-Eischen/NLWebAgent",
        "source_revision": source_commit,
        "source_dirty": bool(dirty_before),
        "source_files_sha256": {name: sha(source / name) for name in source_files},
        "runtime": {
            "python": sys.version.split()[0],
            "playwright": importlib.metadata.version("playwright"),
        },
        "browser": "real headless Chromium launched by the unmodified BrowserController",
        "provider": "scripted_fixture_provider; no model requests or provider spending",
        "model_calls": 0,
        "scope": "Two deterministic local-fixture CLI cases and one automated recording; not arbitrary-site or real-model success measurement.",
        "expectation": "count(#results .result-item) >= 4",
        "fixture": "assets/downloads/nlwebagent-search-fixture.html",
        "fixture_sha256": sha(fixture),
        "fixture_origin": "Byte-identical copy of the reviewed repository's tests/fixtures/search.html",
        "cases": [],
    }

    class QuietHandler(SimpleHTTPRequestHandler):
        def log_message(self, *_args):
            pass

    server = ThreadingHTTPServer(
        ("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(fixture.parent))
    )
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    url = f"http://127.0.0.1:{server.server_port}/nlwebagent-search-fixture.html"
    try:
        with tempfile.TemporaryDirectory(
            prefix="nlwebagent-portfolio-fixture-"
        ) as temporary:
            workspace = Path(temporary)
            env = dict(os.environ)
            env.update(
                {
                    "PYTHONDONTWRITEBYTECODE": "1",
                    "PYTHON_DOTENV_DISABLED": "1",
                    "PYTHONIOENCODING": "utf-8",
                    "HEADLESS": "true",
                    "RECORD_VIDEO": "false",
                    "REUSE_STORAGE_STATE": "false",
                    "ENABLE_LOGIN_POLICIES": "false",
                    "AUTO_CHECKBOXES": "false",
                    "PAUSE_ON_CAPTCHA": "false",
                    "TIMEOUT_SECONDS": "5",
                    "NLWA_SEARCH_QUERY": "test query",
                    "FALLBACK_TO_CLAUDE": "false",
                }
            )
            for scenario, expected_exit, count in [
                ("complete", 0, 4),
                ("missing_outcome", 1, 1),
            ]:
                run_dir = workspace / scenario
                run_dir.mkdir()
                command = [
                    "test",
                    "Search for the fixture query",
                    "--url",
                    url,
                    "--expect",
                    receipt["expectation"],
                    "--output",
                    "results",
                    "--headless",
                ]
                result = subprocess.run(
                    [
                        sys.executable,
                        str(script),
                        "--source",
                        str(source),
                        "--child",
                        scenario,
                        "--",
                        *command,
                    ],
                    cwd=run_dir,
                    env=env,
                    capture_output=True,
                    text=True,
                    encoding="utf-8",
                    timeout=90,
                    check=False,
                )
                reports = list((run_dir / "results").glob("test-report_*.json"))
                if not reports:
                    raise RuntimeError(result.stdout + result.stderr)
                report = json.loads(reports[0].read_text(encoding="utf-8"))
                assert result.returncode == expected_exit, (
                    json.dumps(report, indent=2) + result.stdout + result.stderr
                )
                assert report["execution_status"] == "success"
                assert report["assertions"][0]["actual_value"] == count
                assert report["passed"] == (expected_exit == 0)
                screenshot = max((run_dir / "recordings/screenshots").glob("*.png"))
                screenshot_out = (
                    site / f"assets/images/nlwebagent-{scenario}-2026-11-18.png"
                )
                shutil.copyfile(screenshot, screenshot_out)
                transcript_path = Path(report["artifacts"]["transcript"])
                if not transcript_path.is_absolute():
                    transcript_path = run_dir / transcript_path
                transcript = json.loads(transcript_path.read_text(encoding="utf-8"))
                receipt["cases"].append(
                    {
                        "scenario": scenario,
                        "cli_arguments": command,
                        "process_exit_code": result.returncode,
                        "execution_status": report["execution_status"],
                        "status": report["status"],
                        "passed": report["passed"],
                        "assertions": report["assertions"],
                        "steps": report["steps"],
                        "executed_browser_events": transcript,
                        "final_screenshot": screenshot_out.relative_to(site).as_posix(),
                        "final_screenshot_sha256": sha(screenshot_out),
                    }
                )
            record_dir = workspace / "record"
            record_dir.mkdir()
            result = subprocess.run(
                [
                    sys.executable,
                    str(script),
                    "--source",
                    str(source),
                    "--child",
                    "complete",
                    "--",
                    "record",
                    "--url",
                    url,
                    "--task",
                    "Search for the fixture query",
                    "--name",
                    "recorded_search_fixture",
                    "--output",
                    "example.spec.ts",
                    "--headless",
                    "--no-video",
                ],
                cwd=record_dir,
                env=env,
                capture_output=True,
                text=True,
                encoding="utf-8",
                timeout=90,
                check=False,
            )
            assert result.returncode == 0, result.stdout + result.stderr
            generated = record_dir / "example.spec.ts"
            recording = json.loads(
                (record_dir / "example.spec.recording.json").read_text(encoding="utf-8")
            )
            shutil.copyfile(generated, spec)
            assert 'page.click("#search-btn")' in generated.read_text(encoding="utf-8")
            receipt["recording"] = {
                "process_exit_code": result.returncode,
                "status": recording["status"],
                "executed_browser_events": recording["transcript"],
                "generated_test": spec.relative_to(site).as_posix(),
                "generated_test_sha256": sha(spec),
                "generated_test_unmodified": True,
                "replay_executed": False,
                "scope": "Actual automated browser events exported by the unmodified generator. The export does not automatically include the CLI test's outcome assertion; add that assertion separately before using replay as outcome verification.",
                "replay_setup": f"Serve assets/downloads on 127.0.0.1:{server.server_port} and set NLWA_SEARCH_QUERY=test query. Use @playwright/test with Chromium. The export itself has not been replayed in this receipt.",
            }
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=10)
    dirty_after = subprocess.check_output(
        ["git", "status", "--porcelain"], cwd=source, text=True
    )
    assert dirty_after == dirty_before, "Source checkout changed"
    receipt["source_worktree_unchanged"] = True
    receipt["reproduction_script_sha256"] = sha(script)
    evidence.write_text(json.dumps(receipt, indent=2) + "\n", encoding="utf-8")
    evidence.with_suffix(".sha256").write_text(
        f"{sha(evidence)}  {evidence.name}\n", encoding="utf-8"
    )
    print(
        json.dumps(
            {
                "evidence": str(evidence),
                "cases": [
                    {
                        "scenario": c["scenario"],
                        "exit_code": c["process_exit_code"],
                        "status": c["status"],
                    }
                    for c in receipt["cases"]
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
