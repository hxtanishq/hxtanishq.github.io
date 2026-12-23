/**
 * Astro configuration: a static site with MDX content and a sitemap.
 * SITE_URL can be set at build time. It defaults to the GitHub Pages address.
 * @see https://astro.build/config
 */
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/** Wraps each h2 and what follows it in a section, so a case study can be styled and scrolled part by part. */
const beats = () => (tree) => {
  const out = [];
  let beat = null;
  for (const node of tree.children) {
    if (node.type === 'element' && node.tagName === 'h2') {
      beat = { type: 'element', tagName: 'section', properties: { className: ['beat'] }, children: [node] };
      out.push(beat);
    } else if (beat) beat.children.push(node);
    else out.push(node);
  }
  tree.children = out;
};

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://hxtanishq.github.io',
  integrations: [mdx(), sitemap()],
  markdown: { rehypePlugins: [beats] },
});
