import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Prevent Vite from picking up the root-level Tailwind v3 postcss.config.js
  css: {
    postcss: {
      plugins: [],
    },
  },
  server: {
    port: 5173,
  },
});

