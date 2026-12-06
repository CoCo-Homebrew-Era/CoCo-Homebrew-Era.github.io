---
name: "CoCo Infinity"
section: "Other"
category: "FPGA machines & boards"
type: "Hardware"
description: "Planned FPGA CoCo 3 based on CoCo3FPGA that adds a RISC-V coprocessor, linked into the CoCo 3 I/O page."
maker: "Justin Thomas (justindthomas)"
makers:
  - "Justin Thomas"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 31 May 2026; still in the design phase."
status: "Announced"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/justindthomas/coco-infinity"
---

CoCo Infinity is Justin Thomas's design for an FPGA CoCo 3 that grows out of Gary Becker's [CoCo3FPGA](../coco3fpga/). The CoCo3FPGA 6809/6309 and GIME are kept as a sealed legacy side that runs [NitrOS-9](../nitros-9/) and Disk Extended BASIC unmodified. Alongside it sits an RV32IMC RISC-V soft core, connected by a mailbox and DMA bridge at $FF30-$FF3F in the CoCo 3's I/O page.

Development is on a Terasic DE1 board, with 32-bit work aimed at the DE10-Nano. The project is MIT licensed and still in the design phase.
