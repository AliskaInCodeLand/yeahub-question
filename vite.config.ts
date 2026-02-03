import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/yeahub-question",
  server: {
    port: 3000,
    strictPort: true
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src")
    }
  }
})
