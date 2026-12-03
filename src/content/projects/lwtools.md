---
name: "LWTOOLS"
section: "Applications"
category: "Dev tools"
type: "Software"
description: "lwasm/lwlink cross-assembler and linker for 6809/6309."
maker: "William Astle"
makers:
  - "William Astle"
year: 2009
yearConfidence: "confirmed"
yearNote: "First release Jan 29, 2009 (begun 2006)."
status: "Active"
cocopedia: "Mentioned"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://www.lwtools.ca/"
---

LWTOOLS is William Astle's set of cross-development tools for the 6809 and 6309: the lwasm assembler and the lwlink linker, plus supporting utilities. Astle started it in 2006 because no existing cross-assembler had all the features he wanted. After about two years of on-and-off work, LWTOOLS had its first combined release on January 29, 2009.

lwasm can produce Disk BASIC binaries and OS-9/[NitrOS-9](../nitros-9/) modules, and it's the assembler used to build the whole NitrOS-9 project. It also supports macros, file inclusion and 6809/6309 compatibility modes. Releases continue: version 4.24 came out in April 2025. [CMOC](../cmoc/), the CoCo C compiler, uses lwasm and lwlink as its back end.
