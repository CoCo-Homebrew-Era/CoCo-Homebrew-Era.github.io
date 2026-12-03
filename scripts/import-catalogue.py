#!/usr/bin/env python3
"""One-time import: turn data/catalogue.json (exported from the planning Sheet)
into one Markdown file per project under src/content/projects/.

After the first import the Markdown files are the source of truth; edit them
directly. Re-running this script will NOT overwrite files that already exist
unless you pass --force.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FIELDS = ["name", "category", "type", "description", "maker", "year",
          "yearConfidence", "yearNote", "status", "cocopedia", "cca", "boyle"]


def slugify(s):
    s = s.lower().replace("'", "").replace("+", " plus")
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s


def yaml_str(v):
    return json.dumps(v, ensure_ascii=False)  # JSON strings are valid YAML


def main():
    force = "--force" in sys.argv
    rows = json.loads((ROOT / "data/catalogue.json").read_text())
    sources = json.loads((ROOT / "data/sources.json").read_text())
    out = ROOT / "src/content/projects"
    out.mkdir(parents=True, exist_ok=True)
    seen = set()
    for row in rows:
        p = dict(zip(FIELDS, row))
        slug = slugify(p["name"])
        assert slug not in seen, slug
        seen.add(slug)
        path = out / f"{slug}.md"
        if path.exists() and not force:
            continue
        lines = ["---"]
        for k in FIELDS:
            v = p[k]
            if v is None:
                continue
            lines.append(f"{k}: {v if isinstance(v, int) else yaml_str(v)}")
        src = sources.get(p["name"], [])
        if src:
            lines.append("sources:")
            lines += [f"  - {yaml_str(u)}" for u in src]
        else:
            lines.append("sources: []")
        lines.append("---")
        lines.append("")
        lines.append("<!-- Write-up goes here. Keep it factual and link your sources above. -->")
        lines.append("")
        path.write_text("\n".join(lines))
    print(f"{len(seen)} projects")


if __name__ == "__main__":
    main()
