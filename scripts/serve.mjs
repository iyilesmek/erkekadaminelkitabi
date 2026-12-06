import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'dist')
const port = Number(process.argv[2] || 4173)

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.webmanifest': 'application/manifest+json',
}

http
  .createServer((req, res) => {
    let pathname
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    } catch {
      res.writeHead(400).end('bad request')
      return
    }

    let file = path.join(root, pathname)
    if (!file.startsWith(root)) {
      res.writeHead(403).end('forbidden')
      return
    }

    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      // Dizin isteklerinde sondaki eğik çizgiye yönlendir (göreli yollar için şart).
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { Location: pathname + '/' }).end()
        return
      }
      file = path.join(file, 'index.html')
    }

    if (!fs.existsSync(file)) {
      // SPA fallback (dizin yolları için)
      file = path.join(root, 'index.html')
    }

    const ext = path.extname(file).toLowerCase()
    const stat = fs.statSync(file)
    const range = req.headers.range
    const type = types[ext] || 'application/octet-stream'

    if (range) {
      const [s, e] = range.replace(/bytes=/, '').split('-')
      const start = Number.parseInt(s, 10)
      const end = e ? Math.min(Number.parseInt(e, 10), stat.size - 1) : stat.size - 1
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': type,
      })
      fs.createReadStream(file, { start, end }).pipe(res)
      return
    }

    res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': type, 'Accept-Ranges': 'bytes' })
    fs.createReadStream(file).pipe(res)
  })
  .listen(port, () => {
    console.log(`Erkek Adamın El Kitabı → http://localhost:${port}/`)
  })
