# 360 Research Partners

Website for 360 Research Partners, a clinical research site management organization.

## Stack

- [Astro](https://astro.build) static site, no server needed
- Self-hosted fonts (Source Serif 4, DM Sans) per the 360 Research Partners design system via Fontsource
- Page sections are React islands in `src/components/olea/` (layout and motion adapted from the open-source Olea template); shared tokens, bento grid and expandable tiles live in `kit.tsx`

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serves the built site
```

## Edit content

All copy, contact details, values, study areas and FAQs live in `src/data/site.ts`.
Items marked `TODO` are placeholders to confirm before launch (domain, LinkedIn, quotes).

### Add images and videos

Put files in `public/images/` (JPEG, PNG, WebP, or MP4/WebM for video), then set their paths in the
`media` object in `src/data/site.ts`, for example `hero: '/images/hero.mp4'`. Empty entries show a
labeled placeholder with the size each slot needs.

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this repository. Production branch: `main`.
2. Framework preset: **Astro** (also pinned in `vercel.json`). Build command `npm run build`, output `dist`. No environment variables needed.
3. Deploy. Every pull request then gets its own preview link.
4. Add the custom domain under **Settings → Domains** and follow Vercel's DNS instructions.
5. Update `site` in `astro.config.mjs` to the final domain (used for canonical and social links).
