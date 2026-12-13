// Vite config – ADR-005: the design system lives outside this package (02-design-system), so the dev server
// must be allowed to read the repository root.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../..', import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@ds': fileURLToPath(new URL('../../02-design-system/acme-expense-ds', import.meta.url)) } },
  server: { port: 5173, strictPort: true, fs: { allow: [repoRoot] } },
  test: { environment: 'jsdom', globals: true, setupFiles: ['./test/setup.ts'] },
});
