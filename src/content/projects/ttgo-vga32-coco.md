---
name: "TTGO-VGA32-COCO"
section: "Other"
category: "Emulators"
type: "Software"
description: "CoCo 2 and CoCo 3 emulator firmware for the LilyGo TTGO VGA32 ESP32 board, with VGA output, a 6809 or 6309 CPU, and Speech/Sound and Orchestra-90 emulation."
maker: "reyco2000"
makers:
  - "reyco2000"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 28 May 2026; version 0.24.0 dated 26 November 2026."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/reyco2000/TTGO-VGA32-COCO"
---

TTGO-VGA32-COCO is emulator firmware for the LilyGo TTGO VGA32, an ESP32 board with a VGA port. One firmware runs either a CoCo 2 (MC6847 video) or a CoCo 3 (GIME video, 128 KB to 2 MB), drawing over VGA with the FabGL library.

- the CPU can be switched between MC6809 and HD6309; 6309 NitrOS-9 boots since version 0.18.0
- Program Paks, bank-switched up to 128 KB on the CoCo 3
- Orchestra-90 and Speech/Sound Cartridge emulation

Version 0.24.0 came out on 26 November 2026. It's a different project from Luc Dion's [ESP32 CoCo](../esp32-coco/), which runs on its own ESP32-S3 board.
