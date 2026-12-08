import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base so the build works from any sub-path or a plain static server
  base: './',
  build: {
    target: 'es2018',
    cssCodeSplit: false,
  },
})
