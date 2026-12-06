---
name: "MFDC (Matte Floppy Disk Controller)"
section: "Peripherals"
category: "Storage"
type: "Hardware"
description: "Floppy disk controller cartridge from Brazil (also called CoCoMFDC), built around a WD2793 and a CPLD, for real drives or a Gotek. Designed by Victor Trucco with Maurício Matte; its own MFDC-DOS 1.0 came out in December 2026."
maker: "Victor Trucco and Maurício Matte"
makers:
  - "Victor Trucco"
  - "Maurício Matte"
year: 2025
yearConfidence: "approx."
yearNote: "Retrópolis wrote it up on 1 December 2025, saying the post had sat in drafts for months, so the board existed earlier in 2025 or before."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://retropolis.com.br/2025/12/01/a-controladora-de-disquete-do-samuel-l-jackson/"
  - "https://www.facebook.com/groups/2359462640/permalink/10165246574612641/"
  - "https://www.facebook.com/groups/ClubeColor/"
---

The MFDC, also called the CoCoMFDC, is a new floppy disk controller cartridge for the Color Computer and its clones. Victor Trucco designed it with Maurício Matte, at the request of the Brazilian TRS-Color community, and it's named after Matte: MFDC stands for Matte Floppy Disk Controller.

The controller uses a WD2793 floppy controller chip and a CPLD, and works with real disk drives or a Gotek floppy emulator. From photos of the working board:

- it fits the cartridge housing of the CP 400, the Brazilian CoCo clone
- it comes with ROM versions matching the many TRS-Color variants
- there is a JDOS option, which uses both sides of a disk
- there is a Dragon ROM option too

## MFDC-DOS

At first the board ran existing DOS ROMs. On 4 December 2026 Matte released MFDC-DOS 1.0, a DOS written for the controller. It is Disk BASIC 1.1 compatible and adds new features, some of which use the Gotek. Matte's examples: a `LOADM ,F` that loads faster than the normal `LOADM`, and support for 720 KB DSK images on a Gotek. The ROM image and an English manual are linked from [Matte's announcement](https://www.facebook.com/groups/2359462640/permalink/10165246574612641/) in the TRS-80 Color Computer (CoCo) Facebook group.

## Getting one

The board isn't sold from stock. When Retrópolis wrote it up in December 2025 it was out of stock, with future batches to be made for the WhatsApp and Facebook groups of Clube Color Brasil: interested buyers sign up, get a quote, and a batch is produced.

After the MFDC-DOS release, people in the TRS-80 Color Computer (CoCo) Facebook group asked where to buy a board. On 5 December 2026 Matte replied that he would talk with Victor Trucco and that they might produce another batch. No batch has been announced yet.

Details still to confirm: which machines it has been tested on, and price.
