---
name: "CoCo3FPGA"
section: "Other"
category: "FPGA machines & boards"
type: "Hardware"
description: "CoCo 3 rebuilt in FPGA on Terasic DE1/DE2 boards, with extras such as a second serial port, real-time clock, WiFi module and dual analog joystick ports."
maker: "Gary Becker"
makers:
  - "Gary Becker"
yearConfidence: "unknown"
yearNote: "Working for years before the 2013 CoCo-X Kickstarter."
status: "Active"
cocopedia: "No page"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://sites.google.com/site/dabarnstudio/cocofpga"
---

CoCo3FPGA is Gary Becker's recreation of the Color Computer 3 in an FPGA. It uses John Kent's 6809 CPU core and was developed on Terasic's DE-1 board, an Altera Cyclone II development kit. Becker worked on it quietly for years. Interest jumped around his 2013 [CoCo-X](../coco-x/) Kickstarter, which aimed to turn the design into a production replacement motherboard but wasn't funded.

CoCo3FPGA goes beyond a stock CoCo 3, with new screen modes and faster CPU speeds. An optional analog board, designed by Becker and built by Ed Snider, adds 4MB of SRAM, two analog CoCo joystick ports, a WiFi module, a battery-backed real-time clock and a second RS-232 port.

To reach DriveWire servers, Becker created what's now called the [Becker Port](../becker-port/), which emulators later adopted too. CoCo3FPGA is a supported NitrOS-9 target, and the [MiSTer CoCo 3 core](../mister-coco-3-core/) is descended from its source.
