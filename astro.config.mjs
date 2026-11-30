import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const site = process.env.SITE_URL || 'https://sachinmait.github.io';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
  build: {
    assets: '_astro',
    inlineStylesheets: 'auto',
  },
  vite: {
    ssr: {
      noExternal: ['three', '@react-three/fiber', '@react-three/drei', '@react-three/postprocessing', 'postprocessing'],
    },
    optimizeDeps: {
      include: ['three', 'gsap', 'lenis'],
    },
  },
});
