---
name: "CoCo Dead Test ROM"
section: "Applications"
category: "Demos & utilities"
type: "Software"
description: "Diagnostic ROM for the CoCo 1 and 2 that replaces Color BASIC, sizes the RAM and runs a repeating memory test, reporting by clicks of the cassette relay."
maker: "Tim Lindner (tlindner)"
makers:
  - "Tim Lindner"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 6 November 2026; version 1.0."
status: "Available"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/tlindner/CoCo-Dead-Test"
---

CoCo Dead Test is Tim Lindner's diagnostic ROM for faulty CoCo 1 and 2 machines. It goes in place of the Color BASIC ROM, at `$A000`–`$BFFF`.

It reports through pulses of the cassette relay, so it works even when the RAM or video isn't working. First it signals that the CPU is running and how much RAM it found (4K to 64K, or an error). Then it runs a repeating March-U RAM test, which overwrites memory as it goes.

Version 1.0 came out in November 2026.
