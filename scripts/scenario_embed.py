#!/usr/bin/env python3
"""Embed docs/scenario/screens.json into viewer.html (stdlib only).

  python3 scripts/scenario_embed.py
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCENARIO = ROOT / "docs" / "scenario"
JSON_PATH = SCENARIO / "screens.json"
VIEWER = SCENARIO / "viewer.html"

START = "<!-- SCENARIO_DATA_START -->"
END = "<!-- SCENARIO_DATA_END -->"


def main() -> None:
    if not JSON_PATH.exists():
        print(f"error: missing {JSON_PATH}", file=sys.stderr)
        sys.exit(1)
    if not VIEWER.exists():
        print(f"error: missing {VIEWER}", file=sys.stderr)
        sys.exit(1)

    data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    html = VIEWER.read_text(encoding="utf-8")
    if START not in html or END not in html:
        print("error: viewer.html missing SCENARIO_DATA markers", file=sys.stderr)
        sys.exit(1)

    payload = (
        START
        + "\n<script type=\"application/json\" id=\"scenario-data\">\n"
        + json.dumps(data, ensure_ascii=False, indent=2)
        + "\n</script>\n"
        + END
    )
    before, rest = html.split(START, 1)
    _, after = rest.split(END, 1)
    VIEWER.write_text(before + payload + after, encoding="utf-8")
    n = len(data.get("screens", {}))
    print(f"ok: embedded {n} screens → {VIEWER.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
