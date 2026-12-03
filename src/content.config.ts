import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { SECTION_NAMES } from './lib/sections';

export const STATUSES = ['Active', 'Available', 'Announced', 'Discontinued', 'Never released', 'Unknown'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    // One of the six parts of the site (src/lib/sections.ts)
    section: z.enum(SECTION_NAMES),
    category: z.string(),
    type: z.enum(['Hardware', 'Software']),
    description: z.string(),
    maker: z.string().optional(),
    // Normalized names for the Makers index (people, groups or companies)
    makers: z.array(z.string()).default([]),
    year: z.number().int().optional(),
    // How sure we are of the year: confirmed | approx. | unknown
    yearConfidence: z.enum(['confirmed', 'approx.', 'unknown']).default('unknown'),
    yearNote: z.string().optional(),
    status: z.enum(STATUSES),
    // Presence on the big community references
    cocopedia: z.string().optional(),
    cca: z.string().optional(),
    boyle: z.string().optional(),
    sources: z.array(z.string().url()).default([]),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    // Slugs of projects this post is about (file names in src/content/projects, without .md)
    projects: z.array(z.string()).default([]),
    sources: z.array(z.string().url()).default([]),
  }),
});

export const collections = { projects, news };
