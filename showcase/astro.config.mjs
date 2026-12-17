import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

const root = fileURLToPath(new URL('.', import.meta.url));
const parent = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  integrations: [react()],
  vite: {
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
    ssr: {
      noExternal: ['@adminremix/design-system'],
    },
    server: {
      fs: {
        allow: [root, parent],
      },
    },
  },
});
