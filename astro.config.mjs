// Forest Grand Middle East: static Astro site, deployed on Vercel.
// SITE_URL (optional) sets the canonical domain, e.g. https://forestgrand.ae
// On Vercel, the production URL is picked up automatically when SITE_URL is not set.
import { defineConfig } from 'astro/config';

const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://forestgrand-uae-demo.vercel.app');

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
});
