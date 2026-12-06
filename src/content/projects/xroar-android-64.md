---
name: "XRoar for Android (64-bit)"
section: "Applications"
category: "Emulators"
type: "Software"
description: "Build of XRoar for current 64-bit Android devices, trimmed to the CoCo 1 and 2, with CoCoSDC support and an on-screen keyboard and joystick."
maker: "Carlos A. Camacho"
makers:
  - "Carlos Camacho"
year: 2026
yearConfidence: "confirmed"
yearNote: "Repository created November 2026."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/CarlosCamacho/Xroar-Android-64"
  - "https://www.6809.org.uk/xroar/"
---

This is Ciaran Anscomb's [XRoar](../xroar/) emulator built for current Android phones and Chromebooks (64-bit and 32-bit ARM, and x86-64), Android 7.0 and later. It's trimmed to the Tandy Color Computer 1 and 2: no CoCo 3, Dragon or MC-10.

It adds [CoCoSDC](../cocosdc/) support, taken from the nowhereman999 fork of XRoar and moved onto current upstream XRoar, and an Android front end modelled on XRoar Online: an on-screen CoCo keyboard and joystick, and a settings screen. The repository holds only the Android code and a build script that fetches XRoar and SDL2 at fixed revisions. It's released under the GPL v3.
