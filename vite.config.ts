import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api/n8n': {
        target: process.env.VITE_N8N_URL || 'http://localhost:5678',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/n8n/, ''),
        headers: {
          'X-N8N-API-KEY': process.env.VITE_N8N_API_KEY || '',
        },
      },
    },
  },
})
