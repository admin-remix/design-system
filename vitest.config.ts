import { getViteConfig } from 'astro/config';

export default getViteConfig(
  {
    test: {
      include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
      exclude: ['tests/e2e/**', 'node_modules/**'],
      setupFiles: ['tests/react/setup.ts'],
    },
  },
  { logLevel: 'error' },
);
