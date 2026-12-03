---
name: "Becker Port"
section: "Other"
category: "Storage"
type: "Hardware"
description: "Fast I/O port used by emulators and FPGA clones to talk DriveWire without serial timing limits."
maker: "Gary Becker"
makers:
  - "Gary Becker"
yearConfidence: "approx."
yearNote: "In use by the early 2010s (VCC 1.4.3b, DriveWire 4)."
status: "Active"
cocopedia: "Mentioned"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://hathaway3.github.io/DriveWire/technical/becker-port-specification"
---

The Becker Port is a simple, fast I/O interface for connecting a CoCo to a [DriveWire](../drivewire/) server. Gary Becker created it for his [CoCo3FPGA](../coco3fpga/) so the FPGA machine could reach DriveWire without the bit-banger serial port's timing limits.

It uses just two memory addresses: a status register at $FF41, which shows whether data is waiting, and a data register at $FF42 for reads and writes. It assumes outside hardware handles the physical connection and the buffering.

Emulators picked it up because it's so simple. VCC added it in version 1.4.3 beta, routed through a TCP port on the host computer, and XRoar supports it too. A patch added it to MESS, now part of MAME, together with an HDB-DOS ROM image that uses it. It's now the usual way an emulated or FPGA CoCo talks to a DriveWire server.
