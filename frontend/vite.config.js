import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Production build is served from ai-lab.in/history/ (same layout as workspace/religion).
// Dev server keeps serving from / so `npm run dev` is unchanged.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/history/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
  preview: {
    port: 4173,
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
}));
