---
name: "NitrOS-9"
section: "OS"
category: "Operating systems"
type: "Software"
description: "Community rewrite of OS-9 Level 1/2, tuned for the 6309 and also built for the 6809."
maker: "NitrOS-9 Project"
makers:
  - "NitrOS-9 Project"
yearConfidence: "approx."
yearNote: "Early 1990s, by Bill Noble, Wes Gayle and Curtis Boyle."
status: "Active"
cocopedia: "Own page"
cca: "Not checked"
boyle: "n/a"
sources:
  - "https://www.cocopedia.com/wiki/NitrOS9"
  - "https://github.com/nitros9project/nitros9"
  - "https://nitros9.sourceforge.io/wiki/"
---

NitrOS-9 is a community-built version of Microware's OS-9, the multitasking, multi-user, Unix-like operating system the CoCo ran in the 1980s.

It started with three Canadians, Bill Noble, Wes Gayle and Curtis Boyle, as an enhanced OS-9 Level Two for the CoCo 3. The main reason for it was the then newly discovered extra instructions of the Hitachi 6309, a drop-in replacement for the CoCo's 6809. NitrOS-9 was sold commercially for its first six years, through companies such as Northern Xposure and Farna Systems. In the late 1990s Alan DeKok took it over, and his work with Boisy Pitre led to a revamped, open-source release.

NitrOS-9 was originally 6309-only. It has since been ported to the stock 6809 and to Level One, so it now runs on every Color Computer:

- Level One on the CoCo 1 and 2 (64K)
- Level Two on the CoCo 3, with up to 2MB of RAM
- also the Dragon 64 and Dragon Alpha, [CoCo3FPGA](../coco3fpga/), and newer 6809 machines such as the Foenix F256

It stays compatible with OS-9 system calls, so most existing OS-9 software still works. The project lives on GitHub and builds with [LWTOOLS](../lwtools/) and [ToolShed](../toolshed/). The [Ease of Use](../nitros-9-ease-of-use-eou/) distribution packages it ready to boot.
