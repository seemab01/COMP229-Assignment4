import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// The proxy sends /api and /auth requests from React (port 5174) to Express (port 3000)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    strictPort: true,
    proxy: {
      '/api': { target: 'http://localhost:3000', changeOrigin: true },
      '/auth': { target: 'http://localhost:3000', changeOrigin: true },
    },
  },
  // Unit testing settings (Vitest)
  test: {
    environment: 'jsdom',
    globals: true,
  },
})