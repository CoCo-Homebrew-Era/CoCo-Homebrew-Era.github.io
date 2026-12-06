---
name: "Karateka (CoCo 3)"
section: "Games"
category: "Games"
type: "Software"
description: "CoCo 3 port of the 1984 Apple II game Karateka, made by statically transcoding the 6502 code to 6809. Runs on a 128K CoCo 3."
maker: "Reinaldo Torres (reyco2000)"
makers:
  - "Reinaldo Torres"
year: 2026
yearConfidence: "confirmed"
yearNote: "GitHub repository created 18 November 2026; added to the Color Computer Archive on 19 November 2026."
status: "Available"
cocopedia: "Not checked"
cca: "Yes"
boyle: "Not checked"
sources:
  - "https://github.com/reyco2000/CoCo3-Karateka"
  - "https://github.com/reyco2000/6502to6809-transcode"
  - "https://colorcomputerarchive.com/updates/2026"
  - "https://colorcomputerarchive.com/repo/Disks/Games/"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-492-november-21-2026-nov-14-20/"
---

Reinaldo Torres (reyco2000) ported Jordan Mechner's 1984 Apple II game Karateka to the CoCo 3. He first tried running it under an Apple II emulator for the CoCo 3 (A2CC3), but that ran at about 35% of Apple speed, so he switched to a static transcode: the 6502 code is translated to 6809 ahead of time.

The port first needed a 512K CoCo 3 and was then brought down to a stock 128K machine. The GitHub repository holds only the tools and hand-written code; the build reads the user's own Karateka disk image.

It went up on GitHub on 18 November 2026, the Color Computer Archive added a disk version on 19 November, and CoCo Nation reported the release on 21 November. On 24 November the author published a general 6502-to-6809 transcoding kit for porting other Apple II games to the CoCo 3.

This is a separate project from Paul Shoemaker's 2024 Karateka demo, which is in the archive's demos section.
