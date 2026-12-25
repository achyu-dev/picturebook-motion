import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const packagesDir = fileURLToPath(new URL('./packages', import.meta.url));

export default defineConfig({
  resolve: {
    // Test against source, so tests never depend on an earlier build.
    alias: [
      { find: /^@picturebook-motion\/([^/]+)$/, replacement: `${packagesDir}/$1/src/index.ts` },
    ],
  },
  test: {
    projects: [
      ...readdirSync(packagesDir).map((name) => ({
        extends: true,
        test: { name, root: `${packagesDir}/${name}`, include: ['test/**/*.test.{ts,tsx}'] },
      })),
      { extends: true, test: { name: 'tooling', include: ['tests/**/*.test.js'] } },
    ],
    coverage: {
      provider: 'v8',
      include: ['packages/*/src/**/*.{ts,tsx}'],
      reporter: ['text', 'html', 'lcov'],
    },
  },
});
