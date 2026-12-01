# Forest Grand Middle East

Website for Forest Grand (ООО «Форестгранд») in the UAE and GCC, by Voxire Digital Solutions. Static Astro site, Arabic first, with English and Russian. Deploys on Vercel: see **[DEPLOY.md](DEPLOY.md)**.

```bash
npm install
npm start        # http://localhost:4321/ar/
npm run build    # dist/
```

## Where things are

| Path | What |
| --- | --- |
| `src/data/site.ts` | Facts, UAE contacts, images, demo switch |
| `src/data/products.ts` | Catalogue (29 products), specs from the Forest Grand catalog |
| `src/data/advisor.ts` | Timber Advisor content and recommendation rules |
| `src/i18n/ui.ts` | Shared AR/EN/RU strings |
| `src/pages/[lang]/` | All pages |
| `src/scripts/motion.ts` | Animations (GSAP): travelling plank, wood wipes, pinned strip, marquee |
| `public/js/app.js` | Quote cart, WhatsApp links, brand switch, saved requests |
| `public/js/advisor.js` | Advisor engine for the page and the floating "Ask AI" widget |
| `docs/` | Brief, walkthrough, phase plan, placeholders, message drafts |

## Demo controls

- Brand look: long-press the logo, the small dot at the end of the footer, Shift+B, or `?look=classic` / `?look=uae`.
- Sales inbox preview: `/ar/inbox/`.
- Animations switch off automatically for visitors who prefer reduced motion.
