---
name: "CoCo Am9511 Pak"
section: "Peripherals"
category: "Memory & CPU"
type: "Hardware"
description: "Cartridge adding an AMD Am9511 math coprocessor; about 10x faster floating-point than the BASIC ROM."
maker: "Don Barber"
makers:
  - "Don Barber"
year: 2023
yearConfidence: "confirmed"
yearNote: "Announced March 2023."
status: "Available"
cocopedia: "Mentioned"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/barberd/coco9511pak"
  - "https://pairlist5.pair.net/pipermail/coco/2023-March/179451.html"
---

The CoCo Am9511 Pak is Don Barber's cartridge that adds an AMD Am9511 arithmetic processor, a 1970s math coprocessor originally designed for the 8080. He announced it on the CoCo mailing list in March 2023.

Software sends numbers and commands to the Am9511 and reads back results, so it acts more like an I/O device than a built-in coprocessor. The speed-up is large: with Barber's patches to BASIC, floating-point math runs about ten times faster than the ROM's own routines. Programs that do other work while the chip calculates can gain even more. The design is open source on GitHub.
