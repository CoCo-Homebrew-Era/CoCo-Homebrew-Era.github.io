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
});
