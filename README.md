# CoCo Homebrew Era

A catalogue and news site for Tandy Color Computer projects made since Tandy discontinued the line in 1991.

Live site: https://coco-homebrew-era.github.io/

## How it's built

- [Astro](https://astro.build/) static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.
- **Projects**: one Markdown file per project in `src/content/projects/`. The front matter holds the catalogue fields; the body is the write-up.
- **News**: one Markdown file per post in `src/content/news/`. List project slugs under `projects:` and the post shows up on those project pages.
- A weekly workflow (`check-links.yml`) checks every source link and opens an issue if any have died.

## Adding or editing a project

Copy an existing file in `src/content/projects/`, rename it (lowercase, hyphens), and fill in the fields:

```yaml
---
name: "CoCoSDC"
section: "Peripherals"     # Games | Applications | OS | Internal hardware | Peripherals | Other
category: "Storage"       # finer grouping within the section
type: "Hardware"          # Hardware | Software
description: "One or two sentences."
maker: "Darren Atkinson"
makers: ["Darren Atkinson"] # names for the Makers index; one entry per person or group
year: 2009
yearConfidence: "approx." # confirmed | approx. | unknown
yearNote: "Where the year came from."
status: "Active"          # Active | Available | Announced | Discontinued | Never released | Unknown
sources:
  - "https://www.cocopedia.com/wiki/CoCoSDC"
---

Write-up goes here.
```

Internal hardware goes inside the case (chips, RAM, video boards, keyboards, mods); Peripherals plug in from outside (cartridges, cables, adapters); Other is for whole machines, FPGA cores and reference sites. The six sections are defined in `src/lib/sections.ts`.

The build fails with a clear message if a field is missing or misspelled, so mistakes can't reach the live site.

## Writing a news post

Add `src/content/news/YYYY-MM-DD-short-title.md`:

```yaml
---
title: "Headline"
date: 2026-12-03
summary: "One sentence for the news list and RSS feed."
projects: ["cocosdc-2"]
sources:
  - "https://example.com/announcement"
---

Post text.
```

You can do this entirely in GitHub's web editor; the site redeploys within a couple of minutes.

## Running it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Where the starting data came from

`data/catalogue.json` and `data/sources.json` are the original research export. `scripts/import-catalogue.py` turned them into the project files once; the Markdown files are now the source of truth.
