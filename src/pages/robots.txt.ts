import type { APIRoute } from 'astro';

// robots.txt generated from `site`, so the Sitemap line is always an absolute URL.
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://the-velvet-brew-web.vercel.app');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', base).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
