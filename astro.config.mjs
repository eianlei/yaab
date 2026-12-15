// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeExternalLinks from 'rehype-external-links';

import vue from '@astrojs/vue';
import remarkGemoji from 'remark-gemoji';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [vue()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkGemoji],
      rehypePlugins: [
        [rehypeExternalLinks, {
          target: '_blank',
          rel: ['noopener', 'noreferrer']
        }]
      ]
    })
  },

  vite: {
    plugins: [tailwindcss()]
  }
});