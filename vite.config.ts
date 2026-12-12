import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        'privacy-admin': resolve(__dirname, 'privacy-admin/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
        'data-deletion': resolve(__dirname, 'data-deletion/index.html'),
        gallery: resolve(__dirname, 'gallery/index.html'),
      },
    },
  },
})
