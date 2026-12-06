---
name: "VCC"
section: "Applications"
category: "Emulators"
type: "Software"
description: "CoCo 3 emulator for Windows (originally called Bjork), now maintained on GitHub; 6809/6309, floppy and IDE emulation."
maker: "Joseph Forgione; VCCE team"
makers:
  - "Joseph Forgione"
  - "VCCE team"
yearConfidence: "unknown"
yearNote: "Forgione's 1.x releases predate the 2015 community fork."
status: "Active"
cocopedia: "Own page"
cca: "Yes"
boyle: "n/a"
sources:
  - "https://github.com/VCCE/VCC"
  - "https://www.cocopedia.com/wiki/VCC"
  - "https://github.com/neuroviewalex/VCC-EDB"
  - "https://github.com/callsop/vcc-debug"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-491-november-14-2026-nov-7-13/"
---

VCC (Virtual Color Computer) is a CoCo 3 emulator for Windows, written by Joseph Forgione. It was originally called "Bjork". Forgione took it through releases 1.0 to 1.4.2. By then it had four virtual floppy drives and virtual hard drives through RGBDOS, which Robert Gault helped add.

When Forgione dropped out of sight, community members got hold of the source. They added [Becker Port](../becker-port/) support so VCC could reach a DriveWire server, released as 1.4.3 beta, and in 2015 set up a community fork. That project, VCCE, is maintained on GitHub. It emulates both the 6809 and the 6309, and uses plug-in modules for cartridges and other add-on hardware.

[OVCC](../ovcc/) is a separate portable fork for Linux and macOS.

## Latest news

- November–December 2026: Alex Redman's VCC-EDB fork had releases 2.1.9.34 to 2.1.9.36, fixing bugs and adding programmatic disk swapping in drive 3. In the main project, fixes were merged in early December, and a contributor published vcc-debug, a Visual Studio Code extension for debugging with VCC, on 27 November.
