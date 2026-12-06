---
name: "CoCo Forth"
section: "Applications"
category: "Dev tools"
type: "Software"
description: "Cross-compiled Forth for the CoCo: write Forth on a modern computer, compile it with fc.py and run the result on the 6809."
maker: "ugufru"
makers:
  - "ugufru"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 2 March 2026."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/ugufru/coco"
---

CoCo Forth is a Forth system for the Color Computer that works as a cross-compiler: programs are written in Forth on a modern machine, compiled with the fc.py tool, and run on the CoCo's 6809.

Version 1.2 adds a sound engine for the DAC that runs without blocking, timed by polling HSYNC. Libraries that are not yet released drive the SN76489 in the [Game Master Cartridge](../game-master-cartridge/), the AY chips in the [CoCo PSG](../coco-psg/) and the Symphony-12, and the Orchestra-90.

It's released under the BSD 2-Clause licence.
