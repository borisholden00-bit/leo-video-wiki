"""Generate Claude-readable llms.txt and manifest.json inside wiki/.

Uses relative paths (no leading '/') so all links work under any GitHub Pages
subpath (e.g. https://<user>.github.io/<repo>/). Excludes video/audio files.
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WIKI_DIR = ROOT / "wiki"

EXCLUDED_EXTS = {".mp4", ".m4a", ".wav", ".mov", ".avi", ".mkv", ".webm", ".mp3"}


def rel_posix(path: Path, base: Path = ROOT) -> str:
    return path.relative_to(base).as_posix()


def collect_files(rel_dir: str, exclude_exts: set[str] | None = None) -> list[dict]:
    target = ROOT / rel_dir
    if not target.exists():
        return []
    skip = EXCLUDED_EXTS | (exclude_exts or set())
    entries = []
    for p in sorted(target.rglob("*")):
        if not p.is_file():
            continue
        if p.name == ".gitkeep" or p.suffix.lower() in skip:
            continue
        entries.append(
            {
                "path": rel_posix(p),
                "bytes": p.stat().st_size,
            }
        )
    return entries


def collect_wiki_images(rel_sub: str) -> list[dict]:
    target = WIKI_DIR / rel_sub
    if not target.exists():
        return []
    entries = []
    for p in sorted(target.glob("*.png")):
        entries.append(
            {
                "path": rel_posix(p, WIKI_DIR),
                "bytes": p.stat().st_size,
            }
        )
    return entries


def main() -> None:
    specs = collect_files("docs")
    agents = collect_files("agents")
    templates_bible = collect_files("series-bible")
    templates_ep = collect_files("episodes/_template")
    leo_files = collect_files("series/leo-and-the-rock", exclude_exts={".png", ".jpg", ".jpeg"})
    turnarounds = collect_wiki_images("assets/leo")
    keyframes = collect_wiki_images("assets/leo/shots")

    manifest = {
        "schema_version": "1.0.0",
        "title": "AI Video Production Workflow Wiki & Series Hub",
        "workflow_version": "2.1",
        "hosting": "github-pages",
        "search_indexing": "noindex, nofollow (robots.txt Disallow: /)",
        "excluded_media": sorted(EXCLUDED_EXTS),
        "excluded_note": "Final rendered videos (.mp4) and raw audio (.m4a/.wav) are stored locally and intentionally excluded from Git and GitHub Pages.",
        "entry_points": {
            "wiki_html": "index.html",
            "llms_txt": "llms.txt",
            "manifest_json": "manifest.json",
            "readme": "README.md",
            "robots_txt": "robots.txt",
        },
        "counts": {
            "specs": len(specs),
            "agents": len(agents),
            "leo_docs": len(leo_files),
            "turnaround_pngs": len(turnarounds),
            "keyframe_pngs": len(keyframes),
            "template_files": len(templates_bible) + len(templates_ep),
        },
        "sections": {
            "specs": specs,
            "agents": agents,
            "series_leo_and_the_rock": {
                "docs_and_schemas": leo_files,
                "turnaround_sheets": turnarounds,
                "ep001_keyframes": keyframes,
            },
            "reusable_templates": {
                "series_bible": templates_bible,
                "episode_template": templates_ep,
            },
        },
    }

    manifest_path = WIKI_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    lines = [
        "# AI Video Production Workflow Wiki (v2.1)",
        "",
        "> Static minimal-tool AI filmmaking pipeline, 7 agent contracts, reusable Series Bible templates, and the **Leo and the Rock** Episode 1 production hub (9:16 short-form, 35.20s, 11 single-action shots). All links below are relative to the site root.",
        "",
        "## Core Entry Points",
        "- [Interactive Visual Wiki (4 UML diagrams + Leo hub)](index.html): Standalone HTML/CSS/JS wiki",
        "- [Machine-Readable Manifest](manifest.json): Complete JSON index of every hosted file and byte size",
        "- [Repository README](README.md): Quick-start overview",
        "",
        "## Note on Excluded Media",
        "- Rendered video files (`.mp4`) and audio masters (`.m4a`, `.wav`) are intentionally **excluded** from Git and GitHub Pages. All specs, JSON prompts, scripts, `.SRT` captions, 10 turnaround PNGs, and 22 Gate-A-approved keyframe PNGs are hosted here.",
        "",
        "## Formal Specifications",
    ]
    for item in specs:
        lines.append(f"- [{item['path']}]({item['path']})")

    lines.extend(["", "## Agent Contracts (01–07)"])
    for item in agents:
        lines.append(f"- [{item['path']}]({item['path']})")

    lines.extend(["", "## Leo and the Rock — Bible & Episode 1 Docs"])
    for item in leo_files:
        lines.append(f"- [{item['path']}]({item['path']})")

    lines.extend(["", "## Leo and the Rock — Canonical Turnaround Sheets (10 PNGs)"])
    for item in turnarounds:
        lines.append(f"- [{item['path']}]({item['path']})")

    lines.extend(["", "## Leo and the Rock — Episode 1 Gate A Keyframes (22 PNGs)"])
    for item in keyframes:
        lines.append(f"- [{item['path']}]({item['path']})")

    lines.extend(["", "## Reusable Templates (For Future Series)"])
    for item in templates_bible + templates_ep:
        lines.append(f"- [{item['path']}]({item['path']})")

    llms_path = WIKI_DIR / "llms.txt"
    llms_path.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(
        f"Generated {rel_posix(llms_path)} and {rel_posix(manifest_path)} | "
        f"specs={len(specs)} agents={len(agents)} leo_docs={len(leo_files)} "
        f"turnarounds={len(turnarounds)} keyframes={len(keyframes)}"
    )


if __name__ == "__main__":
    main()
