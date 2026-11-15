import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const root = fileURLToPath(new URL('.', import.meta.url));
const parent = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  vite: {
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
