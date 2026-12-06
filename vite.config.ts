import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { socialMetadata } from './scripts/metadatos-sociales.mjs'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const publicUrl = process.env.VITE_PUBLIC_SITE_URL || env.VITE_PUBLIC_SITE_URL || ''
  return {
    plugins: [react(), socialMetadata(publicUrl, process.env.URL ?? '')],
    // URL de Netlify corresponde al dominio de producción también en previews.
    define: { 'import.meta.env.VITE_DEPLOYED_URL': JSON.stringify(process.env.URL ?? '') },
  }
})
