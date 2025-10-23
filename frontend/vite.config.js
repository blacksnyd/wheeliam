import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: false,
        secure: false,
        ws: true
      }
    }
  },
  build: {
    outDir: '../backend/public',
    assetsDir: 'assets',
    emptyOutDir: false, // Important : ne pas vider tout public/ (sinon index.php est supprimé !)
  }
})

