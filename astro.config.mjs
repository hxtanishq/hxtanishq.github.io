/**
 * Astro configuration: a static site with MDX content and a sitemap.
 * SITE_URL can be set at build time. It defaults to the GitHub Pages address.
 * @see https://astro.build/config
 */
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://hxtanishq.github.io',
  integrations: [mdx(), sitemap()],
});
