import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/travel-clone---backend/', // repo name for GitHub Pages
  plugins: [react()],
})
