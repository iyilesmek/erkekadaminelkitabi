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
 * Geliştirme sunucusunda (npm run dev) alt sayfaları sunar.
 *
 * Modül siteleri `public/<slug>/index.html` olarak derlenmiş halde durur.
 * Vite dev sunucusu dizin isteklerini (`/futbol/`, `/gizlilik/` …) kendi
 * SPA yedeğiyle kök `index.html`'e düşürdüğü için, tıklanan alt sayfa
 * açılmıyor gibi görünüyordu. Bu ara katman isteği ilgili `public/<yol>/index.html`
 * dosyasından sunar; `vite preview` ve Cloudflare zaten doğru çalışır.
 */
function devStaticSubpages() {
  const publicDir = path.resolve(process.cwd(), 'public')

  const handler = (req, res, next) => {
    if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next()
    let pathname
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    } catch {
      return next()
    }
    if (pathname === '/' || pathname.startsWith('/@') || pathname.startsWith('/src/') || pathname.startsWith('/node_modules/')) {
      return next()
    }

    const candidate = path.resolve(publicDir, pathname.replace(/^\/+/, ''))
    if (!candidate.startsWith(publicDir + path.sep)) return next()

    let file = null
    try {
      const stat = fs.statSync(candidate)
      if (stat.isDirectory()) {
        const index = path.join(candidate, 'index.html')
        if (!fs.existsSync(index)) return next()
        if (!pathname.endsWith('/')) {
          res.statusCode = 302
          res.setHeader('Location', pathname + '/')
          return res.end()
        }
        file = index
      } else if (stat.isFile() && pathname.endsWith('.html')) {
        file = candidate
      }
    } catch {
      return next()
    }

    if (!file) return next()
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.setHeader('Cache-Control', 'no-cache')
    if (req.method === 'HEAD') return res.end()
    return res.end(fs.readFileSync(file))
  }

  return {
    name: 'dev-static-subpages',
    configureServer(server) {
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

const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8'))
const appVersion = String(pkg.version || '1.0.0')
const semverMatch = appVersion.match(/^(\d+)\.(\d+)\.(\d+)/)
const appVersionCode = semverMatch
  ? Number(semverMatch[1]) * 10000 + Number(semverMatch[2]) * 100 + Number(semverMatch[3])
  : 10000

export default defineConfig({
  // Kök derleme Cloudflare Pages + Capacitor için '/' tabanıyla çalışır;
  // bağımsız modül siteleri scripts/build-modules.mjs içinde göreli base ('./')
  // ile ayrı ayrı derlenir (mutlak yollar asset() ile çözülür).
  base: BASE,
  define: {
    __EA_ASSET_BASE__: JSON.stringify(BASE),
    __EA_APP_VERSION__: JSON.stringify(appVersion),
    __EA_APP_VERSION_CODE__: JSON.stringify(appVersionCode),
  },
  plugins: [react(), legacyMedia(), devStaticSubpages()],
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
