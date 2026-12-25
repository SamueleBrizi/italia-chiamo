import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// base './' = percorsi relativi: funziona su Netlify, in sottocartelle e in anteprima.
// Numero di versione: su GitHub Actions è il numero della compilazione, in locale "dev".
const BUILD = process.env.GITHUB_RUN_NUMBER ?? 'dev';

export default defineConfig({
  base: './',
  define: { __APP_BUILD__: JSON.stringify(BUILD) },
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { target: 'es2020', sourcemap: false },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
} as never);
