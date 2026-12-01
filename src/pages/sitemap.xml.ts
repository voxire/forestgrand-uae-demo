// sitemap.xml with hreflang alternates for Arabic, English and Russian.
import type { APIRoute } from 'astro';
import { LANGS } from '../data/site';
import { PRODUCTS } from '../data/products';

const PAGES = ['', 'products', 'advisor', 'origin', 'applications', 'delivery', 'quality', 'about', 'contact', 'quote', 'profile', ...PRODUCTS.map((p) => `products/${p.slug}`)];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || '').replace(/\/$/, '');
  const u = (l: string, p: string) => `${base}/${l}/${p ? p + '/' : ''}`;
  const urls = PAGES.flatMap((p) =>
    LANGS.map((l) => `  <url>\n    <loc>${u(l, p)}</loc>\n${LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${u(a, p)}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${u('ar', p)}"/>\n  </url>`),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
