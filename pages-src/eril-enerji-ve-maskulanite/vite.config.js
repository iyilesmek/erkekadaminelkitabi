import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Eril Enerji ve Maskülanite sitesinin kendi derleme ayarı.
 *
 * Bağımsız derleme:  npm run build
 * Çıktı:             ../../public/eril-enerji-ve-maskulanite
 */
export default defineConfig({
  base: './',
  publicDir: false,
  define: {
    __EA_ASSET_BASE__: JSON.stringify(process.env.EA_ASSET_BASE || '/'),
  },
  plugins: [react()],
  build: {
    outDir: path.resolve('..', '..', 'public', 'eril-enerji-ve-maskulanite'),
    emptyOutDir: true,
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1400,
  },
})
