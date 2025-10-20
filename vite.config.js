import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      '7c82f8937a4c.ngrok-free.app',
      'localhost',
      '127.0.0.1'
    ]
  }
})
