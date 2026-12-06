import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Netlify URL corresponde al dominio de producción, también en deploy previews.
  define: { 'import.meta.env.VITE_DEPLOYED_URL': JSON.stringify(process.env.URL ?? '') },
})
