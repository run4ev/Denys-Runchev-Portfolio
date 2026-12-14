// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://run4ev.github.io/Denys-Runchev-Portfolio/
// Local builds keep the intended custom domain and a root base.
const onGitHubPages = process.env.GITHUB_PAGES === 'true';

// https://astro.build/config
export default defineConfig({
  site: onGitHubPages ? 'https://run4ev.github.io' : 'https://runchev.design',
  base: onGitHubPages ? '/Denys-Runchev-Portfolio' : undefined,
  trailingSlash: 'never',
  integrations: [mdx(), preact(), sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: {
    // Heavy imagery: let astro:assets generate AVIF/WebP at several widths.
    responsiveStyles: true,
    layout: 'constrained',
  },
});
