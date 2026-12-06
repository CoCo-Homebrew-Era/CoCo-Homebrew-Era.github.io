---
name: "PAK FAN"
section: "Games"
category: "Games"
type: "Software"
description: "Maze-chase fan game in Semigraphics 12 for the 64K CoCo 1/2 and CoCo 3, in 6809 assembly, with 40 levels and arcade-style ghost behaviour."
maker: "Carlos A. Camacho"
makers:
  - "Carlos Camacho"
year: 2026
yearConfidence: "confirmed"
yearNote: "Repository created October 2026; the title screen reads (C) 2026 CAMCO."
status: "Active"
cocopedia: "Not checked"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://github.com/CarlosCamacho/PAK-FAN"
---

PAK FAN is an unofficial maze-chase fan game by Carlos A. Camacho (CAMCO), written in 6809 assembly. It runs in Semigraphics 12, a 64×96, eight-colour mode of the CoCo's MC6847 video chip, and needs a 64K CoCo 1 or 2, or a CoCo 3.

- 40 levels made in the game's own browser-based maze editor, with tunnels and a ghost house; after level 40 it goes round again with faster ghosts
- ghosts follow the arcade's scatter and chase rules
- 17 original sounds played by a three-voice wave-table synth through the 6-bit DAC
- a title menu for keyboard or joystick control and the choice of sound output: the built-in DAC, the Games Master Cartridge, the Speech/Sound Cartridge, Orchestra-90 or CoCoXSID (the last three in a Multi-Pak)
- on a CoCo 3 it switches the GIME into SG12 and sets the palette to match a CoCo 2

The source, build tools and built game files are in the GitHub repository, which was still being updated in November 2026. The author notes the game has been tried only in the XRoar emulator so far, and the add-on sound cartridges are untested on real hardware.
