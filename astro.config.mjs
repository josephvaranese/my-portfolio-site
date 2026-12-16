import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Static output deploys on Vercel with zero config (framework preset: Astro).
// React powers the animated page sections in src/components/olea/.
export default defineConfig({
  site: 'https://360researchpartners.com', // TODO: replace with the final domain
  output: 'static',
  integrations: [react()],
});
