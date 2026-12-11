// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://runchev.design', // TODO: confirm final domain
  trailingSlash: 'never',
  integrations: [mdx(), preact(), sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: {
    // Heavy imagery: let astro:assets generate AVIF/WebP at several widths.
    responsiveStyles: true,
    layout: 'constrained',
  },
});
