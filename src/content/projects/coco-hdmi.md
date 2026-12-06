---
name: "CoCo-HDMI"
section: "Internal hardware"
category: "Video"
type: "Hardware"
description: "Open-source board for the CoCo 2's MC6847 socket that adds HDMI video and audio using a Tang Nano 9K FPGA, while keeping composite and RF output."
maker: "Scott M. Baker (smbaker)"
makers:
  - "Scott M. Baker"
year: 2026
yearConfidence: "confirmed"
yearNote: "Blog post and GitHub repository both dated 29 August 2026; Hackaday covered it on 2 September 2026."
status: "Available"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://www.smbaker.com/hdmi-on-the-trs-80-color-computer-2"
  - "https://hackaday.com/2026/09/02/hdmi-for-the-color-computer-2/"
  - "https://github.com/sbelectronics/coco-hdmi"
---

CoCo-HDMI is Scott M. Baker's interposer board that gives the CoCo 2 HDMI output. It sits in the MC6847 VDG socket with the original chip piggybacked on top, so the composite and RF outputs keep working. Baker built it because he couldn't get hold of a [CoCoVGA](../cocovga/) or CoCoDV board.

A Tang Nano 9K FPGA watches the VDG's memory fetches and copies them into shadow RAM. A second 6847 core, taken from hoglet67's AtomGodilVideo, then draws the picture at 720×480p over HDMI with 48 kHz audio.

- audio is digitised with an MCP3201 ADC
- 74LVC245s handle level shifting
- Baker estimates the parts at $30–50
- it does not work on a CoCo 3

Gerbers, schematics and firmware are on GitHub under the Apache 2.0 licence.
