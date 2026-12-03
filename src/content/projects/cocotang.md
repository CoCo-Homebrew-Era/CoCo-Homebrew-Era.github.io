---
name: "CoCoTANG"
section: "Internal hardware"
category: "FPGA machines & boards"
type: "Hardware"
description: "Open-source upgrade built on a Tang Nano 20K FPGA that gives a CoCo 1/2 CoCo 3 features. Keeps the original 6809E and PIAs; the FPGA does GIME video and memory (up to 8 MB), HDMI and analog video, and an SD-card Glenside-compatible IDE."
maker: "Felipe Antoniosi (lfantoniosi)"
makers:
  - "Felipe Antoniosi"
year: 2026
yearConfidence: "approx."
yearNote: "Hackster write-up Dec 2026; first public release date not confirmed."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/lfantoniosi/CoCoTANG"
  - "https://www.hackster.io/news/it-s-never-too-late-to-upgrade-your-coco-5e4d6831bf15"
---

CoCoTANG is Felipe Antoniosi's open-source upgrade that gives the Color Computer 1 and 2 the abilities of a CoCo 3. Tandy never offered CoCo 1 and 2 owners an upgrade path; getting CoCo 3 features meant buying a new computer.

The board is built around a Tang Nano 20K FPGA. It isn't an emulator: the CoCo's own MC6809E processor and motherboard PIAs keep running. The FPGA takes over the GIME video and memory system, adding:

- CoCo 3 graphics modes
- up to 8 MB of RAM
- HDMI and analog video output
- an SD-card-backed IDE interface compatible with the [Glenside IDE controller](../glenside-ide-controller/)

The project is a set of boards: a main board carrying the CPU and FPGA, daughterboards for the two PIAs, adapter boards for the 74LS138 decoders, optional component/RGB and composite/S-Video output boards, and an optional HDB-DOS ROM cartridge. KiCad files, FPGA sources, manufacturing files and a bill of materials are all in the GitHub repository. Hackster covered the project in December 2026.
