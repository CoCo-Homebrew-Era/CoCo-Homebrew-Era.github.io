---
name: "MiSTer CoCo 3 core"
section: "Other"
category: "FPGA machines & boards"
type: "Hardware"
description: "CoCo 3 core for the MiSTer FPGA platform, with up to 2MB RAM, virtual floppies and hard drives."
maker: "Stan Hodge (current core, from CoCo3FPGA); earlier port by Roger Taylor"
makers:
  - "Stan Hodge"
  - "Roger Taylor"
year: 2019
yearConfidence: "approx."
yearNote: "Roger Taylor's port existed by 2019; Stan Hodge's core released Dec 2021."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://misterfpga.org/viewtopic.php?p=40366"
---

MiSTer is a popular open FPGA platform that recreates many computers and consoles, and the Color Computer 3 is one of them. Roger Taylor had a CoCo 3 port on MiSTer by 2019, which he then moved to the older [MiST](../mist-mistica-coco-3/) board.

The CoCo 3 core distributed with MiSTer today was released in December 2021 by Stan Hodge. It descends from Gary Becker's [CoCo3FPGA](../coco3fpga/) and needs MiSTer's SDRAM add-on. Hodge keeps improving it:

- early 2022 releases made [CoCoSDC](../cocosdc/) emulation run reliably at the 7.16 MHz turbo speed
- they also added a [GIME-X](../gime-x/)-compatible turbo interface with 2.68 MHz and 9.54 MHz modes
- later updates, including in 2024, refined cycle-accurate 6809 timing

A separate MiSTer core covers the CoCo 1 and 2.
