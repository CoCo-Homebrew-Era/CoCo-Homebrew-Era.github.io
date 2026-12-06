---
name: "coco-grub"
section: "Internal hardware"
category: "Demos & utilities"
type: "Software"
description: "Power-on boot menu for the CoCo 2, served from a One ROM in the motherboard ROM socket, for choosing a ROM set, diagnostics or Dragon BASIC."
maker: "wdathing"
makers:
  - "wdathing"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 20 November 2026."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/wdathing/coco-grub"
---

coco-grub is a boot menu for the CoCo 2. It runs from a One ROM fitted in the motherboard ROM socket, and at power-on lets you pick which ROM set to start.

- It first targets the CoCo 2 models 26-3134 and 26-3136, which have a single 27128 ROM socket; boards with two sockets are planned.
- The menus include diagnostics and a Dragon submenu that runs a patched Dragon 32 BASIC on the CoCo 2.
- With a flying lead to the CTS* line, Disk Extended BASIC or [HDB-DOS](../hdb-dos/) can boot from the motherboard socket with no cartridge plugged in.

The repository was created on 20 November 2026 and was last updated on 30 November 2026.
