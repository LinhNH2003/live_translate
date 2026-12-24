import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Bản tiện ích: không nhúng API key từ .env vào gói sẽ chia sẻ cho người khác
  envPrefix: mode === 'extension' ? ['EXT_'] : ['VITE_', 'API_'],
  ...(mode === 'extension' && {
    base: './',
    publicDir: 'extension',
    build: { outDir: 'dist-extension', modulePreload: { polyfill: false } },
  }),
  server: {
    port: 3000,
    open: false,
  },
}))
