// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Static output: Vercel serves dist/ directly, no adapter needed.
// PUBLIC_SITE_URL is read from the build environment (Vercel project env vars). Fallback is a placeholder; see PLACEHOLDERS.md.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://the-velvet-brew-web.vercel.app',
  output: 'static',
  build: { inlineStylesheets: 'always' }, // one small stylesheet: inline it, no render-blocking request
  integrations: [sitemap()], // pinned @astrojs/sitemap 3.7.8 (no peer constraints; checked with npm ls)
  vite: { plugins: [tailwindcss()] },
});
