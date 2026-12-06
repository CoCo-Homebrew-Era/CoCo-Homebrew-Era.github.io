---
name: "GIME-X"
section: "Internal hardware"
category: "Video"
type: "Hardware"
description: "FPGA drop-in replacement for the CoCo 3 GIME chip, adding VGA output and a faster CPU clock mode."
maker: "Gary Becker (Verilog) and Ed Snider (hardware)"
makers:
  - "Gary Becker"
  - "Ed Snider (Zippster)"
year: 2019
yearConfidence: "approx."
yearNote: "Project page dated March 2019."
status: "Unknown"
cocopedia: "Mentioned"
cca: "Not found"
boyle: "n/a"
sources:
  - "https://thezippsterzone.com/2019/03/27/gime-x/"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-490-november-7-2026-oct-31-nov-6/"
---

The GIME-X is an FPGA-based replacement for the CoCo 3's GIME, its custom graphics and memory chip. That matters because original GIMEs are no longer made, so a failed one is hard to replace. Gary Becker, of [CoCo3FPGA](../coco3fpga/), wrote the logic; Ed Snider designed and built the hardware around an Altera Cyclone IV FPGA.

Beyond replacing the chip, it adds:

- **video:** VGA output at 640x480 (with artifact colors simulated), plus improved composite and S-video
- **graphics modes:** 640x225 in 16 colors, and 320x225 or 640x112 in 256 colors from a 512-color palette, plus the SG8, SG12 and SG24 semigraphics modes
- **speed:** a software-selectable 2.86 MHz turbo mode alongside the usual 0.89 and 1.78 MHz
- **memory:** up to 2MB of RAM directly, without a separate memory-management board, and a DMA mode

It plugs into the GIME's socket using a low-profile plug Snider designed with a 3D-printed body. The project page dates from March 2019, with prototypes tested later that year. The [MiSTer CoCo 3 core](../mister-coco-3-core/) supports GIME-X's turbo interface, and Roger Taylor's FPGA clones also aim for GIME-X compatibility.

## Latest news

- Early November 2026: Nine Finger Tom showed a video of what is likely to be the first game made for GIME-X, a clone of Ascent. It needs GIME-X, a 6309 and at least 2 MB, and runs in a true 256-colour mode.
