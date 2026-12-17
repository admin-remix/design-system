import { getViteConfig } from 'astro/config';
import react from '@vitejs/plugin-react';

export default getViteConfig(
  {
    plugins: [react()],
    test: {
      include: ['tests/**/*.test.{ts,tsx}'],
      exclude: ['tests/e2e/**', 'node_modules/**'],
      setupFiles: ['./tests/setup.ts', './tests/react/setup.ts'],
    },
  },
  { logLevel: 'error' },
);
