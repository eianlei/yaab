// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeKatex from 'rehype-katex';
import rehypeMermaid from 'rehype-mermaid';
import remarkMath from 'remark-math';
import { fileURLToPath } from 'node:url';

import vue from '@astrojs/vue';
import remarkGemoji from 'remark-gemoji';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [vue()],
  markdown: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    processor: unified({
      remarkPlugins: [remarkGemoji, remarkMath],
      rehypePlugins: [
        [rehypeExternalLinks, {
          target: '_blank',
          rel: ['noopener', 'noreferrer']
        }],
        [rehypeMermaid, { strategy: 'inline-svg' }],
        rehypeKatex,
      ]
    })
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
    alias: {
      '@yaab-site/content-images': fileURLToPath(
        new URL('./src/lib/content-images.ts', import.meta.url)
      ),
      },
    },
  }
});