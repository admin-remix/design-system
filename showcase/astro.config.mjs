import { defineConfig } from 'astro/config';

export default defineConfig({
  srcDir: 'src',
  outDir: 'dist',
  vite: {
    server: { fs: { allow: ['..'] } },
  },
});
