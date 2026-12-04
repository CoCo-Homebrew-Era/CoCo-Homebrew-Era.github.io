---
name: "CoCo SDC"
section: "Peripherals"
category: "Storage"
type: "Hardware"
description: "SD-card cartridge that emulates floppy drives and hard disks, with flash ROM banks; runs SDC-DOS."
maker: "Darren Atkinson"
makers:
  - "Darren Atkinson"
year: 2009
yearConfidence: "approx."
yearNote: "Year per CoCopedia."
status: "Active"
cocopedia: "Own page"
cca: "Yes"
boyle: "n/a"
sources:
  - "https://www.cocopedia.com/wiki/CoCoSDC"
  - "https://colorcomputerarchive.com/repo/Documents/Manuals/Hardware/CoCo%20SDC%20User%20Guide%20v4%20(Darren%20Atkinson).pdf"
  - "https://www.manualslib.com/manual/1333897/Color-Computer-Coco-Sdc.html"
---

The CoCo SDC is Darren Atkinson's SD-card storage cartridge for the Color Computer. He began work on it in 2009. The original idea was only to add floppy-controller emulation to a DriveWire connection, but it grew into a full floppy-controller replacement that reads disk images from an SD card.

It plugs into the cartridge port and runs SDC-DOS, a patched Disk Extended Color BASIC with extra commands for mounting disk images, programming its flash and launching ROM images. It also emulates the Tandy floppy controller closely enough for software that talks to the disk hardware directly, which plain "software hook" approaches can't do. Other features:

- 128K of flash, split into eight 16K banks that can be selected in hardware or software, so cartridge ROM images can live on the card
- an LBA mode for large virtual hard-disk images
- built-in DriveWire support, with automatic speed setup for the CoCo 1, 2 or 3
- a "disk switch" button for multi-disk programs
- a board that fits a Tandy FD-502 drive enclosure

The CoCo SDC works on every CoCo model and on Dragon computers. It has been built by second-source makers as well as the original designer, and the Color Computer Archive publishes ready-made SD-card image sets for it. Its successor, the [CoCo SDC-2](../cocosdc-2/), was announced in late 2026.
