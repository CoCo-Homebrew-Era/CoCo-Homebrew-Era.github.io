---
name: "Joust (CoCo 3)"
section: "Games"
category: "Games"
type: "Software"
description: "Conversion of Williams' arcade Joust."
maker: "Glen Hewlett"
makers:
  - "Glen Hewlett"
year: 2021
yearConfidence: "confirmed"
yearNote: "Released Aug 2021."
status: "Available"
cocopedia: "Not checked"
cca: "Yes"
boyle: "Yes"
sources:
  - "https://nowhereman999.wordpress.com/2021/08/17/joust-is-now-available-for-the-coco-3/"
  - "https://atariage.com/forums/topic/324341-joust-for-the-coco-3/"
---

Glen Hewlett's CoCo 3 version of Williams' 1982 arcade game Joust came out in August 2021. The arcade machine also used a 6809 CPU, which helped Hewlett build the conversion from the original arcade code.

The arcade board had a blitter, sound chips and more colors, so Hewlett reworked those parts:

- sprites are drawn with optimized 6809 code
- graphics are adapted to the CoCo 3's palette
- sounds are recorded samples, played through the CoCo's DAC on a timed interrupt

The game needs a CoCo 3 with expanded memory to hold the samples. A month later Hewlett followed it with [Defender](../defender-coco-3/), and he has also converted Pac-Man.
