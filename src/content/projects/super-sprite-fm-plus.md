---
name: "Super Sprite FM+"
section: "Peripherals"
category: "Video"
type: "Hardware"
description: "Cartridge for Dragon and CoCo with a Yamaha V9958 video chip, YM2413 FM sound and a YM2149 sound generator."
maker: "John Whitworth (DragonPlus Electronics)"
makers:
  - "John Whitworth"
year: 2021
yearConfidence: "approx."
yearNote: "Buyers awaiting delivery Dec 2021."
status: "Unknown"
cocopedia: "Mentioned"
cca: "Not found"
boyle: "n/a"
sources:
  - "https://git.redump.net/mame/tree/src/devices/bus/coco/dragon_msx2.cpp"
  - "https://archive.worldofdragon.org/phpBB3/viewtopic.php?p=24217"
---

The SuperSprite FM+ is a cartridge from John Whitworth's DragonPlus Electronics. It works on both the Dragon and the Color Computer; the project was earlier known as "Dragon MSX 2+". It brings MSX2+-class hardware to a 6809 machine:

- a Yamaha **V9958** video chip with 128K of video RAM, giving hardware sprites and far richer graphics than the stock video chip
- a Yamaha **YM2413** FM synthesizer
- a Yamaha **YM2149** sound generator, the same chip family as Ed Snider's [CoCo PSG](../coco-psg/)

It grew out of earlier experiments that paired a Wordpak2+ board (V9958) with the CoCo PSG on a Dragon. Boards and kits have been sold in small batches; buyers were waiting on deliveries in late 2021, and a run of seven kits sold out in early 2025. MAME emulates it.

Most software for it comes from Pere Serrat, who has ported dozens of AGD-engine games in a series of [game packs](../supersprite-fm-plus-game-packs/) that run on both the Dragon and the CoCo.
