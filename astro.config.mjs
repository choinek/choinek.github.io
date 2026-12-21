// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { polishOrphans } from './src/satteri-polish.ts';

export default defineConfig({
  site: 'https://adrian.chojnicki.pl',
  trailingSlash: 'always',
  output: 'static',
  // Keep whitespace between inline elements (Astro 7 default 'jsx' would drop it).
  compressHTML: true,
  build: { format: 'directory', inlineStylesheets: 'auto' },
  i18n: {
    locales: ['en', 'pl'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    // Components render to static HTML at build time; no client:* directives anywhere.
    react(),
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', pl: 'pl-PL' } } }),
  ],
  markdown: {
    // Sätteri is Astro's default processor; named here only to add our plugin. MDX inherits it.
    processor: satteri({ mdastPlugins: [polishOrphans] }),
    shikiConfig: { theme: 'css-variables' },
  },
  // Self-hosted at build time, font-display: swap, size-matched fallbacks.
  // latin-ext covers Polish characters.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--astro-font-display',
      weights: [300, 400, 500],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--astro-font-sans',
      weights: [400, 500],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--astro-font-mono',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
    },
  ],
});
