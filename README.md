# 360 Research Partners

Website for 360 Research Partners, a clinical research site management organization.

## Stack

- [Astro](https://astro.build) static site, no server needed
- Self-hosted fonts (Source Serif 4, DM Sans) per the 360 Research Partners design system via Fontsource

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serves the built site
```

## Edit content

All copy, contact details, values and study areas live in `src/data/site.ts`.
Items marked `TODO` are placeholders to confirm before launch (email, phone, location, hours, domain).

## Deploy on Vercel

1. Import this repository in Vercel.
2. Framework preset: **Astro** (detected automatically). Build command `npm run build`, output `dist`.
3. Update `site` in `astro.config.mjs` to the final domain.
