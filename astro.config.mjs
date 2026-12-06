// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The repo is CoCo-Homebrew-Era/CoCo-Homebrew-Era.github.io, so GitHub Pages
// serves the site at the root of https://coco-homebrew-era.github.io/.
// If you move to a custom domain, change SITE and keep BASE as '/'.
export default defineConfig({
  site: process.env.SITE ?? 'https://coco-homebrew-era.github.io',
  base: process.env.BASE ?? '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Old news URLs from before the file names were matched to the post dates.
  redirects: {
    '/news/2026-12-02-cocotang/': '/news/2026-12-01-cocotang/',
    '/news/2026-12-03-cocosdc-2-announced/': '/news/2026-11-29-cocosdc-2-announced/',
  },
});
