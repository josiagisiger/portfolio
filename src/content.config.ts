import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { iconNames } from './icons';

// One MDX file per project and language: src/content/projects/<en|de>/<slug>.mdx
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string(),
    /** Meta description of the project page. */
    description: z.string(),
    /** Lead text under the title on the project page. */
    subtitle: z.string(),
    /** Text on the project card on the home page. */
    summary: z.string(),
    tech: z.string(),
    group: z.enum(['school', 'free']),
    order: z.number().int(),
    icon: z.enum(iconNames),
    status: z.object({ label: z.string(), planned: z.boolean().default(false) }).optional(),
    /** Bullet points in the card's "Quick look" fold. */
    peek: z.array(z.string()).min(1),
    /** Key facts next to the title; values may contain inline HTML. */
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    /** false: card only, no project page yet. */
    page: z.boolean().default(true),
    /** Optional id for the card, for links from elsewhere on the page. */
    anchor: z.string().optional(),
  }),
});

// Imprint, disclaimer and privacy: src/content/legal/<en|de>.md
const legal = defineCollection({
  loader: glob({ base: './src/content/legal', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    subtitle: z.string(),
    /** Who runs the site, next to the title; values may contain inline HTML. */
    facts: z.array(z.object({ label: z.string(), value: z.string() })).min(1),
  }),
});

export const collections = { projects, legal };
