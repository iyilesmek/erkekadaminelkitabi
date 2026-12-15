import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Yerel geliştirmede "Arabalar" videolarını ana origin üzerinden sunar.
 *
 * Video dosyaları depoya girmez (yüzlerce MB). Klasör yeri ortam değişkeniyle
 * belirlenir:
 *   ARABALAR_MEDIA_ROOT=C:\arabalar      (varsayılan)
 *
 * Klasör yoksa ara katman sessizce devre dışı kalır; istek 404 döner ve
 * arayüz "Video bu sürümde yer almıyor" durumunu gösterir. Böylece proje,
 * videolar olmadan da sorunsuz derlenir ve çalışır.
 */
const MEDIA_PREFIX = '/media/'
const ARABALAR_ROOT = path.resolve(process.env.ARABALAR_MEDIA_ROOT || 'C:\\arabalar')

function mimeOf(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  if (ext === '.mp4') return 'video/mp4'
  if (ext === '.webm') return 'video/webm'
  return 'application/octet-stream'
}

function legacyMedia() {
  const handler = (req, res, next) => {
    if (!req.url) return next()
    let pathname
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    } catch {
      res.statusCode = 400
      return res.end('Geçersiz medya adresi')
    }
    if (!pathname.startsWith(MEDIA_PREFIX)) return next()

    // Klasör yoksa boşuna dosya sistemi taraması yapma.
    if (!fs.existsSync(ARABALAR_ROOT)) {
      res.statusCode = 404
      return res.end('Medya klasörü tanımlı değil')
    }

    const relative = pathname.slice(MEDIA_PREFIX.length)
    const filePath = path.resolve(ARABALAR_ROOT, relative)

    // Yol kaçışı (../..) ve var olmayan dosya koruması.
    if (
      !filePath.startsWith(ARABALAR_ROOT + path.sep) ||
      !fs.existsSync(filePath) ||
      !fs.statSync(filePath).isFile()
    ) {
      res.statusCode = 404
      return res.end('Medya bulunamadı')
    }

    const stat = fs.statSync(filePath)
    const type = mimeOf(filePath)
    const range = req.headers.range

    if (range) {
      const [startRaw, endRaw] = range.replace(/bytes=/, '').split('-')
      const start = Number.parseInt(startRaw, 10)
      const end = endRaw ? Math.min(Number.parseInt(endRaw, 10), stat.size - 1) : stat.size - 1
      if (Number.isNaN(start) || Number.isNaN(end) || start > end) {
        res.statusCode = 416
        res.setHeader('Content-Range', `bytes */${stat.size}`)
        return res.end()
      }
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': type,
      })
      return fs.createReadStream(filePath, { start, end }).pipe(res)
    }

    res.writeHead(200, {
      'Content-Length': stat.size,
      'Content-Type': type,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache',
    })
    fs.createReadStream(filePath).pipe(res)
  }

  return {
    name: 'legacy-arabalar-media',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

/**
 * Kök derleme YALNIZCA dizin sayfasını üretir.
 * Modül sayfaları scripts/build-modules.mjs ile ayrı ayrı derlenir.
 *
 * Yayın adresi: Cloudflare Pages (kök). GitHub Actions yalnızca doğrulama
 * yapar, yayına almaz; bu nedenle derleme tabanı her zaman '/'.
 * Farklı bir alt dizinde yayınlanacaksa: VITE_BASE=/alt-dizin/
 */
const BASE = process.env.VITE_BASE || '/'

export default defineConfig({
  base: BASE,
  define: {
    __EA_ASSET_BASE__: JSON.stringify(BASE),
  },
  plugins: [react(), legacyMedia()],
  server: { port: 5173, open: false },
  preview: { port: 4173, open: false },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: path.join(process.cwd(), 'index.html'),
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
})
