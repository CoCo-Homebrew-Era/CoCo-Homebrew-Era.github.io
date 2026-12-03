// The six parts of the catalogue, in the order they appear on the site.
export const SECTIONS = [
  { name: 'Games', slug: 'games', blurb: 'New games, ports and remakes.' },
  { name: 'Applications', slug: 'applications', blurb: 'Emulators, development tools, utilities and demos.' },
  { name: 'OS', slug: 'os', blurb: 'Operating systems and Disk BASIC replacements.' },
  { name: 'Internal hardware', slug: 'internal-hardware', blurb: 'Upgrades that go inside the case: CPUs, RAM, video boards, keyboards and mods.' },
  { name: 'Peripherals', slug: 'peripherals', blurb: 'Things that plug in from outside: cartridges, storage, sound, networking, cables and adapters.' },
  { name: 'Other', slug: 'other', blurb: 'Whole machines, FPGA cores and clones, archives and references.' },
] as const;
export const SECTION_NAMES = SECTIONS.map((s) => s.name) as unknown as readonly [string, ...string[]];
export const sectionSlug = (name: string) => SECTIONS.find((s) => s.name === name)!.slug;
