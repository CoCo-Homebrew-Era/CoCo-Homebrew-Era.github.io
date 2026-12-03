---
name: "CoCo USB Serial Pak"
section: "Peripherals"
category: "Networking"
type: "Hardware"
description: "Cartridge that looks like a Tandy Deluxe RS-232 Pak to the CoCo and a USB serial device to a PC. Open source."
maker: "Don Barber"
makers:
  - "Don Barber"
year: 2022
yearConfidence: "confirmed"
yearNote: "Per CoCopedia's timeline and the designer."
status: "Available"
cocopedia: "Mentioned"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/barberd/cocousbserial"
---

The CoCo USB Serial Pak is Don Barber's open-source cartridge for connecting a CoCo to a modern computer over USB. To the CoCo it looks like Tandy's Deluxe RS-232 Pak or Direct Connect Modem Pak, both built around the 6551 serial chip. To the PC it's an ordinary USB serial device.

Because it imitates the original hardware, existing CoCo terminal and communications software works without changes. Changes in the USB connection stand in for the modem-control lines of a real RS-232 link. Barber built it in 2022 and released the design under the GPL. It's a fast link between a CoCo and a PC, like a null-modem cable, but it doesn't let the CoCo use USB devices; his later [CoCo USB Host](../coco-usb-host/) does that.
