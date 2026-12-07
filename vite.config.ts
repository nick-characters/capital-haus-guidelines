import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build runs from any folder (artifact hosting).
// Fonts are inlined as data URIs because the artifact host only allows inline fonts.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    assetsInlineLimit: (file) => (file.endsWith('.woff2') || file.endsWith('.svg') ? true : undefined),
    chunkSizeWarningLimit: 1500,
    // Stable file names so republishing replaces the same files.
    rollupOptions: { output: { entryFileNames: 'assets/app.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } },
  },
})
