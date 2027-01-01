#!/usr/bin/env python3
"""Rebuild problems/manifest.json preserving all animation/render flags."""
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROBLEMS_DIR = ROOT / "problems"
RENDERS_DIR = ROOT / "renders"

entries = []
for meta_path in sorted(PROBLEMS_DIR.glob("*/metadata.json")):
    meta = json.loads(meta_path.read_text(encoding="utf-8"))
    folder = meta_path.parent
    render = RENDERS_DIR / f"{folder.name}.mp4"
    meta["folder"] = str(folder.relative_to(ROOT))
    meta["has_storyboard"] = (folder / "storyboard.md").exists()
    meta["has_scene"] = (folder / "scene" / "index.html").exists()
    meta["has_render"] = render.exists()
    if render.exists():
        meta["render_file"] = str(render.relative_to(ROOT))
    else:
        meta.pop("render_file", None)
    entries.append(meta)

entries.sort(key=lambda x: int(x["id"]))
(PROBLEMS_DIR / "manifest.json").write_text(json.dumps(entries, indent=2) + "\n", encoding="utf-8")

done = [e for e in entries if e["has_scene"]]
tot = Counter(e["difficulty"] for e in entries)
dn = Counter(e["difficulty"] for e in done)
print(f"Manifest: {len(done)} / {len(entries)} animated")
for d in ("Hard", "Medium", "Easy"):
    print(f"  {d:<6}: {dn[d]:>3} / {tot[d]:<3} ({tot[d] - dn[d]} pending)")
