---
name: "DriveWire"
section: "Applications"
category: "Storage"
type: "Software"
description: "Virtual disks, printer and networking served from a PC over the CoCo's bit-banger serial port; DW4 added a Java server."
maker: "Cloud-9 (Boisy Pitre); DW4 by Aaron Wolfe"
makers:
  - "Cloud-9"
  - "Boisy Pitre"
  - "Aaron Wolfe"
year: 2003
yearConfidence: "confirmed"
yearNote: "DriveWire began in 2003."
status: "Active"
cocopedia: "Own page"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://www.cocopedia.com/wiki/DriveWire"
  - "https://github.com/boisy/drivewire"
  - "https://hathaway3.github.io/DriveWire/"
  - "https://github.com/DrPitre/DriveWire"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-490-november-7-2026-oct-31-nov-6/"
---

DriveWire lets a Color Computer use a modern computer as its disk drive. A server program on the PC holds virtual disk images, and the CoCo reads and writes them over its built-in serial ("bit-banger") port. No floppy hardware is needed.

DriveWire began in 2003, when working floppy drives were getting scarce. Boisy Pitre wrote DriveWire 3, which Cloud-9 sold along with the HDB-DOS ROM that the CoCo boots from. Aaron Wolfe's open-source, Java-based DriveWire 4 server came next and added internet features, which were shown publicly around 2010.

The protocol now has several independent servers, including Mike Furman's Python [PyDriveWire](../pydrivewire/), and it reaches beyond the serial port. The [Becker Port](../becker-port/) lets emulators and FPGA machines talk DriveWire at high speed, and [CoCo-FujiNet](../coco-fujinet/) uses the DriveWire protocol over WiFi. [NitrOS-9](../nitros-9/) has DriveWire drivers, so the whole operating system can boot and run from virtual disks.

The official DriveWire repository moved to GitHub in 2023.

## Latest news

- Early November 2026: Boisy Pitre added a Remote File Manager that lets NitrOS-9 run files straight from the host computer, and the DriveWire desktop server now runs on Windows, Mac and Linux. The Swift server reached v0.2.0-rc.3 on 15 November.
