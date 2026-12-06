---
name: "CoCo Zero"
section: "Other"
category: "Emulators"
type: "Software"
description: "Firmware that runs the XRoar emulator on a Waveshare RP2350-PiZero board, making a 65×30 mm CoCo 2 or CoCo 3 with HDMI video and sound, USB-C input and microSD."
maker: "Paul Cunningham (ugufru)"
makers:
  - "Paul Cunningham"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 28 May 2026; version 0.8.0 released 24 November 2026."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/ugufru/xroar-waveshare-rp2350-pizero"
  - "https://api.github.com/repos/ugufru/xroar-waveshare-rp2350-pizero/releases"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-493-november-28-2026-nov-21-27/"
---

CoCo Zero is a port of [XRoar](../xroar/), the Tandy CoCo and Dragon emulator, to the Waveshare RP2350-PiZero, a 65×30 mm board. It outputs a locked, tear-free 60 fps picture with sound over HDMI, takes input over USB-C and loads software from microSD.

One firmware offers four machines:

- CoCo Zero, a 128 KB CoCo 3 with extras
- CoCo 2+
- a stock CoCo 2
- a stock 128 KB CoCo 3

A game's own settings file can switch the board to the machine it needs. The firmware is a `.uf2` file, flashed using the board's BOOT button.

Version 0.8.0 came out as a pre-release on 24 November 2026, and The CoCo Nation covered it on 28 November 2026. USB MIDI support was added on 1 December 2026. The same author has also ported XRoar to the Adafruit Fruit Jam (RP2350B).
