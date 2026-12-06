---
name: "Elite (CoCo 1/2)"
section: "Games"
category: "Games"
type: "Software"
description: "Work-in-progress 6809 rewrite of the space trading game Elite for the 64K CoCo 1/2, following the BBC Micro original's data and rules, with disk overlays and banked cartridge support."
maker: "Ronivon Costa (costarc)"
makers:
  - "Ronivon Costa"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 7 October 2026; a disk version was added to the Color Computer Archive on 25 November 2026."
status: "Active"
cocopedia: "Not checked"
cca: "Yes"
boyle: "Not checked"
sources:
  - "https://github.com/costarc/Elite-TRS-80-Color"
  - "https://colorcomputerarchive.com/updates/2026"
  - "https://colorcomputerarchive.com/repo/Disks/Games/"
---

Ronivon Costa (costarc) is rewriting Elite in 6809 assembly for a 64K CoCo 1 or 2. The rewrite follows the data and rules of the BBC Micro original and uses disk overlays, with support for banked cartridges as well.

The build makes disk and cartridge images with [LWTOOLS](../lwtools/) and [ToolShed](../toolshed/). Ship blueprints and text are generated from a separate checkout of Mark Moxon's BBC Micro Elite source, which isn't included in the repository.

The project is still in progress. The Color Computer Archive added a disk version on 25 November 2026.
