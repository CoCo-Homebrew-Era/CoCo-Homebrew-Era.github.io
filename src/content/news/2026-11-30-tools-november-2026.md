---
title: "November updates for CoCo development tools"
date: 2026-11-30
summary: "New releases of XRoar, CMOC, ugBASIC, ToolShed, DriveWire and LLVM-MC6809, plus the first versions of Enhanced DOS BASIC and the PRISM desktop."
projects: ["xroar", "cmoc", "ugbasic", "toolshed", "drivewire", "llvm-mc6809", "vcc", "enhanced-dos-basic", "prism-desktop", "fujidos", "coco-dead-test-rom"]
sources:
  - "https://www.6809.org.uk/xroar/"
  - "http://sarrazip.com/dev/cmoc.html"
  - "https://ugbasic.substack.com/p/rilasciato-ugbasic-1182"
  - "https://github.com/nitros9project/toolshed"
  - "https://github.com/DrPitre/DriveWire"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-490-november-7-2026-oct-31-nov-6/"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-492-november-21-2026-nov-14-20/"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-493-november-28-2026-nov-21-27/"
---

Many of the tools CoCo programmers rely on had new releases in November 2026:

- **[XRoar](../../projects/xroar/) 1.13.1** (15 November): 6309 timing fixes, floppy-controller fixes, and better rendering of some CoCo 3 modes.
- **[CMOC](../../projects/cmoc/) 0.1.101** (16 November): bug fixes and optimizations for the 6809 C compiler.
- **[ToolShed](../../projects/toolshed/) 2.7.0** (19 November), with the first release of DiskShed. Early December commits add a command that grades a cassette WAV recording by how a CoCo would read it.
- **[ugBASIC](../../projects/ugbasic/) 1.18.2** (22 November): compiled sprites and playback of WAV, OGG and MP3 samples through the 6-bit DAC.
- **[LLVM-MC6809](../../projects/llvm-mc6809/) 1.1.0** (30 November): faster, smaller code.
- **[DriveWire](../../projects/drivewire/)**: a Remote File Manager for NitrOS-9 and a desktop server for Windows, Mac and Linux are in the works; the Swift server reached 0.2.0-rc.3.

New this month were [Enhanced DOS BASIC](../../projects/enhanced-dos-basic/) for the 512K CoCo 3, which runs in Alex Redman's VCC-EDB fork of [VCC](../../projects/vcc/); [PRISM](../../projects/prism-desktop/), a Finder-style desktop for NitrOS-9; [FujiDOS](../../projects/fujidos/) 1.0, HDB-DOS with FujiNet additions; and Tim Lindner's [CoCo Dead Test ROM](../../projects/coco-dead-test-rom/) for diagnosing CoCo 1 and 2 memory.
