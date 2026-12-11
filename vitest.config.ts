import { defineConfig } from 'vitest/config';

// Unit tests of the core in a DOM without a browser; components are checked through the demo routes.
export default defineConfig({
  test: {
    environment: 'happy-dom',
    include: ['test/**/*.test.ts'],
  },
});
