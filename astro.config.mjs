import { defineConfig } from 'astro/config';

// Sitio 100% estático: no necesita adaptador. Vercel lo sirve desde /dist.
export default defineConfig({
  site: 'https://yaninaunrein.vercel.app',
  devToolbar: { enabled: false },
});
