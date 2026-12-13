import { defineConfig } from 'astro/config';

// Static output deploys on Vercel with zero config (framework preset: Astro).
export default defineConfig({
  site: 'https://360researchpartners.com', // TODO: replace with the final domain
  output: 'static',
});
