---
name: "CoCoVGA"
section: "Internal hardware"
category: "Video"
type: "Hardware"
description: "FPGA daughterboard in the 6847 socket giving CoCo 1/2 a VGA output."
maker: "Brendan Donahe, Ed Snider and Steve Spiller"
makers:
  - "Brendan Donahe"
  - "Ed Snider (Zippster)"
  - "Steve Spiller"
year: 2017
yearConfidence: "confirmed"
yearNote: "Per CoCopedia's timeline."
status: "Unknown"
cocopedia: "Mentioned"
cca: "Not found"
boyle: "n/a"
sources: []
---

CoCoVGA gives the CoCo 1 and 2 a VGA output. It's an FPGA board that installs in the socket of the 6847 video chip. CoCopedia lists it as working on the CoCo 1 and 2, the MC-10 and the Dragon, which all use the same video chip, and its timeline credits it to Brendan Donahe, Ed Snider and Steve Spiller in 2017.

Besides cleaner video, CoCoVGA adds extended modes that some software uses:

- a 64-column text mode, supported by NitrOS-9 and FUZIX on the [MOOH](../mooh/)
- a 16-color mode that lets [Treasure Island Defense](../treasure-island-defense/) run on a CoCo 1 or 2

Ed Snider also made the [CoCoVGA SAM Accelerator](../cocovga-sam-accelerator/) to go with it.
