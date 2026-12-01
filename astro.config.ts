import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { rehypeExternalLinks, rehypeSections } from './src/plugins/rehype';

// Served as a GitHub Pages project site at https://josiagisiger.github.io/portfolio/
export default defineConfig({
  site: 'https://josiagisiger.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    // The unified (remark/rehype) processor, so the site's own rehype plugins can run.
    processor: unified({ rehypePlugins: [rehypeExternalLinks, rehypeSections] }),
  },
});
