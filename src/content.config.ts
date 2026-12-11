import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies. One MDX file per case in src/content/cases.
 * `theme` re-colours the case page (hero, accent); the shell stays neutral.
 */
const cases = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // lowercase display name, e.g. "interstack"
      order: z.number(), // 1 = first on Home
      summary: z.string(), // one-line list description
      intro: z.string(), // the single large statement under the hero
      year: z.string(),
      duration: z.string().optional(),
      role: z.string(),
      team: z.string(),
      scope: z.string(),
      result: z.string(),
      tags: z.array(z.string()).default([]),
      access: z.enum(['public', 'password']).default('public'),
      draft: z.boolean().default(false),
      cover: image().optional(),
      heroVideo: z.string().optional(), // path under /public/media or CDN URL
      theme: z.object({
        accent: z.string(), // brand accent, used for dots, rules, hero
        heroInk: z.string().default('#111111'), // text colour on the hero/accent
        tint: z.string(), // soft tint for placeholders and list previews
      }),
      credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
      next: z.string().optional(), // id of the next case
    }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['Article', 'Workflow', 'Resource', 'Experiment']),
    date: z.coerce.date(),
    readingTime: z.string().optional(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { cases, lab };
