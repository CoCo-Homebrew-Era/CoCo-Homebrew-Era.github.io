---
name: "CoCo-FujiNet"
section: "Peripherals"
category: "Networking"
type: "Hardware"
description: "WiFi multi-peripheral: disk images, printer, clock and network access via the DriveWire protocol."
maker: "Thomas Cherryhomes and FujiNet team"
makers:
  - "Thomas Cherryhomes"
  - "FujiNet team"
year: 2024
yearConfidence: "confirmed"
yearNote: "Official CoCo support in FujiNet firmware 1.4 (August 2024); prototypes earlier."
status: "Active"
cocopedia: "No page"
cca: "Yes"
boyle: "n/a"
sources:
  - "https://fujinet.online/?p=3426"
  - "https://fujinetwifi.github.io/fujinet-docs"
  - "https://fujinet.online/2025/04/02/fujinet-firmware-1-5-released/"
  - "https://fujinet.online/2026/05/02/fujinet-firmware-1-6-0-released/"
  - "https://fujinet.online/2026/06/19/fujinet-firmware-1-6-1-released/"
  - "https://fujinet.online/2026/11/15/fujiblast-now-available-in-lobby/"
  - "https://github.com/FujiNetWIFI/fujinet-hardware/tree/master/Coco"
  - "https://retropolis.com.br/2026/01/26/wi-fi-pro-trs-color-cp400-e-cia-ltda-temos/"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-490-november-7-2026-oct-31-nov-6/"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-492-november-21-2026-nov-14-20/"
  - "https://thecoconation.com/the-coco-nation-news-stories-for-episode-493-november-28-2026-nov-21-27/"
---

FujiNet is an open-source WiFi device for 8-bit computers. It started on the Atari and now also supports the Apple II, Coleco Adam, Commodore machines and the Color Computer. On the CoCo it plugs into the cartridge port and runs a short cable to the serial port.

It gives a CoCo:

- virtual disk drives loaded from an SD card or from network file servers (TNFS), alongside any real floppy drives
- network access for telnet BBSes, file transfer and online multiplayer games
- a virtual printer and real-time clock

The CoCo version uses the DriveWire protocol, so it works with Disk BASIC and NitrOS-9 alike. Owners report booting OS-9 and NitrOS-9 straight from TNFS servers. The configuration screen loads instantly from the cartridge.

Prototype hardware came first. Official CoCo support arrived in FujiNet firmware 1.4 in 2024, along with a cartridge version built on the ESP32-S3. Firmware 1.5 followed in April 2025. Ready-made units have been sold on Tindie, and the hardware design files are in the [fujinet-hardware repository](https://github.com/FujiNetWIFI/fujinet-hardware/tree/master/Coco).

## Firmware 1.6

Firmware 1.6.0 (May 2026) brought a large set of CoCo changes:

- Dragon support
- file copy, and the Lobby command, now working in the configuration program
- scrolling display of long file and directory names in the configuration program
- full clock functions
- fixes to WiFi connection and saved network settings, DriveWire disk counts, and file handle leaks in long sessions

Firmware 1.6.1 (June 2026) followed with what the release notes call "tons of bugfixes" for the CoCo.

## Games in the Lobby

FujiNet's Lobby lists online multiplayer games across all its platforms. Games there that support the CoCo 1, 2 and 3 include FujiBlast, added in November 2026.

## Brazilian batch

In January 2026 Retrópolis reported a group buy for Brazilian TRS-Color and CP 400 owners, with Maurício Matte organising it and Victor Trucco building the cartridges. It had enough buyers to go ahead.

## Latest news

- Early November 2026: FujiNet is dropping its Google Drive, Gmail and Calendar services because of their cost. FujiNet Blackjack by Rich Stephens came out for the CoCo 1/2 and CoCo 3.
- Late November 2026: FujiBarrage, a multiplayer artillery game for up to 10 players, came out for the CoCo 1/2 and CoCo 3.
