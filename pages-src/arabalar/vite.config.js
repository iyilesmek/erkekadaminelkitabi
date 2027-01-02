import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const MEDIA_PREFIX = '/media/'

function mediaServer() {
  const root = process.cwd()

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

    const relative = pathname.slice(MEDIA_PREFIX.length)
    const filePath = path.resolve(root, relative)
    if (!filePath.startsWith(root + path.sep) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      res.statusCode = 404
      return res.end('Medya bulunamadı')
    }

    const stat = fs.statSync(filePath)
    const ext = path.extname(filePath).toLowerCase()
    const type = ext === '.mp4' ? 'video/mp4' : ext === '.webm' ? 'video/webm' : 'application/octet-stream'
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
    name: 'local-media-server',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

export default defineConfig({
  // Site /arabalar/ altında yayınlanır; varlık yolları göreli olmalı.
  base: './',
  // Görseller kökteki public/images altından /images/... ile servis edilir;
  // pages-src/arabalar/public/images kopyası pakete girmemeli (AAB boyutu).
  publicDir: false,
  plugins: [react(), mediaServer()],
  server: {
    port: 5173,
    open: false,
  },
})
