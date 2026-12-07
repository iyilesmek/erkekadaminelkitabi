import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Tek bir modülün bağımsız derlemesi.
 *
 * Her modül kendi kökünde (build-modules/<slug>) derlenir; böylece çıktı
 * yalnızca o sayfanın HTML + JS + CSS'ini içerir. Sonuç dist/pages/<slug>/
 * altına taşınır (scripts/build-modules.mjs).
 */
const slug = process.env.EA_MODULE_SLUG

export default defineConfig({
  root: path.resolve('build-modules', slug),
  base: './',
  publicDir: false,
  define: {
    __EA_ASSET_BASE__: JSON.stringify(process.env.EA_ASSET_BASE || '/'),
  },
  plugins: [react()],
  build: {
    outDir: 'out',
    emptyOutDir: true,
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1400,
  },
})
