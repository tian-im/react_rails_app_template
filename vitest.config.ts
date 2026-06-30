import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['app/frontend/**/*.{test,spec}.{ts,tsx,js}'],
    setupFiles: ['app/frontend/tests/setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['app/frontend/**'],
      exclude: [
        'app/frontend/index.css',
        'app/frontend/**/__stories__/**',
        'app/frontend/**/README.md',
        'app/frontend/components/ui/catalog.ts',
        'app/frontend/components/ui/index.ts',
      ],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100,
      },
    },
  },
});
