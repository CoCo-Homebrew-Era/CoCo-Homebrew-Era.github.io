---
name: "MOOH"
section: "Peripherals"
category: "Storage"
type: "Hardware"
description: "Cartridge combining 512K memory expansion with an SD card interface, for Dragon and CoCo."
maker: "Tormod Volden and team"
makers:
  - "Tormod Volden"
year: 2018
yearConfidence: "approx."
yearNote: "Working board shown April 2018."
status: "Unknown"
cocopedia: "Mentioned"
cca: "Not found"
boyle: "n/a"
sources:
  - "https://nitros9.sourceforge.io/mooh/"
  - "https://pairlist5.pair.net/pipermail/coco/2019-May/171301.html"
---

The MOOH is Tormod Volden's memory and storage cartridge for the Dragon and the CoCo 1 and 2. It adds 512K of RAM and an SPI interface with a microSD card slot, so the computer gets far more memory and a modern way to store and load software.

A working board was shown in April 2018. The project's SD-card images can dual-boot two systems on either a Dragon or a CoCo: NitrOS-9 Level 2 by default, or [FUZIX](../fuzix/) if BREAK is held at power-on. Each system detects the machine and picks the right keyboard layout. The SDBOOT boot ROM loads an operating system kernel from the card at power-on.

[XRoar](../xroar/) emulates the MOOH's SPI interface and SD card. Henry Strickland's 2026 Copico-Centipede cartridge borrows techniques the MOOH introduced.
