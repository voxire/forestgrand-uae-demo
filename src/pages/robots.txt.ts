// robots.txt: blocks everything while PUBLIC_DEMO is on, opens the site at launch.
import type { APIRoute } from 'astro';
import { DEMO } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || '').replace(/\/$/, '');
  const body = DEMO
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /ar/inbox/\nDisallow: /en/inbox/\nDisallow: /ru/inbox/\n\nSitemap: ${base}/sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
