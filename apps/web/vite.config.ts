import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const API = process.env.VITE_DEV_API_PROXY;

export default defineConfig({
  base: '/appliances_accessories/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': resolve(import.meta.dirname, 'src') } },
  server: {
    port: 5173,
    proxy: API ? { '/api': API, '/uploads': API, '/sitemap.xml': API, '/robots.txt': API } : {},
  },
  build: { sourcemap: false, chunkSizeWarningLimit: 700 },
  test: { environment: 'jsdom', globals: true, setupFiles: ['src/test/setup.ts'], css: false },
});
