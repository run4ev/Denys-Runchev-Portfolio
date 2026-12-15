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
      // project overview block at the top of the case (all optional; empty rows are hidden)
      domain: z.string().optional(), // "HR tech · hiring marketplace"
      market: z.string().optional(), // region / market
      users: z.string().optional(), // who the product serves
      platforms: z.string().optional(),
      deliverables: z.array(z.string()).default([]), // "What was done" list
      tags: z.array(z.string()).default([]),
      access: z.enum(['public', 'password']).default('public'),
      draft: z.boolean().default(false),
      cover: image().optional(),
      heroVideo: z.string().optional(), // path under /public/media or CDN URL; wins over reel
      // hero slideshow previewing the case (3–8 slides); falls back to cover
      reel: z.array(z.object({ src: image(), label: z.string() })).optional(),
      // large auto-advancing hero stage (16:9 slides); switches the hero to the stage layout:
      // intro beside the title, stage, then the project overview inside the band
      stage: z.array(z.object({ src: image(), label: z.string() })).optional(),
      // split hero (wins over stage): title + intro in column 1, one image from column 2 to the
      // right page edge running under the header; project overview below on the page background.
      // video (path under /public/media, with a poster) wins over src; with neither the slot
      // shows a placeholder labelled with alt.
      heroImage: z
        .object({
          src: image().optional(),
          video: z.string().optional(),
          poster: z.string().optional(),
          alt: z.string(),
        })
        .optional(),
      theme: z.object({
        accent: z.string(), // brand accent, used for dots, rules, hero
        heroInk: z.string().default('#111111'), // text colour on the hero/accent
        tint: z.string(), // soft tint for placeholders and list previews
      }),
      credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
      next: z.string().optional(), // id of the next case
      // alternative version of another case (its id): own URL, not listed, shares its nav slot
      variantOf: z.string().optional(),
    }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['Article', 'Experiment', 'Resource']),
    date: z.coerce.date(),
    readingTime: z.string().optional(),
    // external link: the row opens this URL in a new tab and no Lab page is generated
    href: z.string().url().optional(),
    source: z.string().optional(), // publisher of an external link, shown in place of reading time
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { cases, lab };
