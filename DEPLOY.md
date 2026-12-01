# Deploying Forest Grand Middle East on Vercel

The site is a static Astro build. Vercel detects it automatically from `vercel.json`; there is no server, database or API key to set up.

## Option A: from GitHub (recommended for the client)

1. Push this folder to a GitHub repository (the `source/` PDFs, `node_modules/` and `dist/` are already ignored).
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Astro** (pre-filled). Build command `npm run build`, output `dist` (pre-filled by `vercel.json`).
4. Environment variables (Project → Settings → Environment Variables):

   | Name | Demo value | Live value | What it does |
   | --- | --- | --- | --- |
   | `PUBLIC_DEMO` | `true` | `false` | `true` keeps every page out of Google (meta robots + robots.txt). Set `false` at launch. |
   | `SITE_URL` | (leave empty) | `https://www.yourdomain.ae` | Canonical links, hreflang and sitemap. If empty, Vercel's production URL is used. |

5. **Deploy.** Every push to `main` redeploys automatically.

## Option B: from this Mac, with the Vercel CLI

```bash
cd ~/Development/forestgrand-uae-demo
npm install
npx --yes vercel@59.24.0            # first time: links or creates the project, makes a preview
npx --yes vercel@59.24.0 --prod     # production deployment
```

Set the same environment variables with `npx vercel@59.24.0 env add PUBLIC_DEMO` or in the dashboard.

## Custom domain

Vercel → Project → Settings → **Domains** → add `www.yourdomain.ae` and follow the DNS instructions. Then set `SITE_URL` to that domain and redeploy.

## What `vercel.json` does

- Redirects `/` to `/ar/` (the site is Arabic first).
- Trailing slashes on every URL (matches the Astro build).
- Long-term caching for hashed assets in `/_astro/`, one week for `/img/`.
- Basic security headers.

## Before launch (switch from demo to live)

1. Fill the UAE details in `src/data/site.ts` (`UAE` block): WhatsApp number (digits only in `whatsappNumber`), phone, email, address, legal name, licence, hours.
2. Replace the illustrative Unsplash photos (`STOCK` in `src/data/site.ts`) with real UAE projects, and download the images currently loaded from forest-grand.ru (`SITE_IMG`) into `public/img/` so the site no longer depends on the old site.
3. Have the Arabic copy reviewed by a native speaker.
4. Remove or hide the demo pages if wanted: `src/pages/[lang]/inbox.astro` and `phase-2.astro` (they stay out of search either way).
5. Set `PUBLIC_DEMO=false` and `SITE_URL`, redeploy, then submit `https://www.yourdomain.ae/sitemap.xml` in Google Search Console.

See `docs/placeholders.md` for the full list of items to confirm.

## Local commands

```bash
npm install
npm start          # dev server: http://localhost:4321/ar/
npm run build      # static files in dist/
npm run preview    # serve the built site
```

Node 20.3 or newer.
