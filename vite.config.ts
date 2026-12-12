import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { readdirSync, existsSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import { socialMetadata } from './scripts/metadatos-sociales.mjs'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const publicUrl = process.env.VITE_PUBLIC_SITE_URL || env.VITE_PUBLIC_SITE_URL || ''
  // Una entrada HTML por campaña publicada. Las carpetas sin index.html
  // no forman parte del build y no se muestran por sí mismas en el catálogo.
  const entries:Record<string,string>={portal:fileURLToPath(new URL('./index.html',import.meta.url))}
  for(const entry of readdirSync(new URL('./campanas/',import.meta.url),{withFileTypes:true})){
    if(!entry.isDirectory()||!(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).test(entry.name))continue
    const html=fileURLToPath(new URL('./campanas/'+entry.name+'/index.html',import.meta.url))
    if(existsSync(html))entries['campaign-'+entry.name]=html
  }
  return {
    plugins: [react(), socialMetadata(publicUrl, process.env.URL ?? '')],
    build: { rollupOptions: { input: entries } },
    // URL de Netlify corresponde al dominio de producción también en previews.
    define: { 'import.meta.env.VITE_DEPLOYED_URL': JSON.stringify(process.env.URL ?? '') },
  }
})
