
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/xp-profile/',
  build: {
    cssMinify: false,
  },
})
