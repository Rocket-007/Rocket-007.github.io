import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // This matches the current GitHub Pages repository URL.
  base: '/portfolioTest/',
})
