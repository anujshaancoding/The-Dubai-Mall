import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config
// NOTE: deploying to a GitHub Pages *project* page? set base to '/<repo-name>/'.
// For Vercel/Netlify root deploys, keep '/'. The `postbuild` script copies
// index.html → 404.html so deep links (e.g. /deck/why) resolve on static hosts.
export default defineConfig({
  plugins: [react()],
  // '/' for local dev + root deploys (Vercel/Netlify). The GitHub Pages workflow
  // injects VITE_BASE='/<repo-name>/' so a project page resolves assets correctly.
  base: process.env.VITE_BASE || '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Keep the one heavy vendor (motion) in its own chunk; sections
          // lazy-load into per-section chunks automatically.
          motion: ['framer-motion'],
          router: ['react-router-dom'],
        },
      },
    },
  },
})
