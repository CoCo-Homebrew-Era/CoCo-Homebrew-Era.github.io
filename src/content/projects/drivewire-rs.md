---
name: "drivewire-rs"
section: "Applications"
category: "Storage"
type: "Software"
description: "Clean-room, cross-platform DriveWire 3 and 4 server written in Rust, for a real serial line or a Becker port."
maker: "Justin Thomas (justindthomas)"
makers:
  - "Justin Thomas"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 20 May 2026."
status: "Available"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/justindthomas/drivewire-rs"
---

drivewire-rs is a [DriveWire](../drivewire/) server written from scratch in Rust. It speaks DriveWire 3 and 4 over a real serial line or a [Becker port](../becker-port/), and runs on several platforms.

It has been tested against the real [HDB-DOS](../hdb-dos/) and [NitrOS-9](../nitros-9/) drivers. It supports DriveWire 4's virtual serial channels: `dw attach` opens a terminal to a NitrOS-9 login from the host's shell.

It's released under the Apache 2.0 licence.
