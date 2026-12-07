/**
 * Her modülü AYRI bir uygulama olarak derler.
 *
 * Çıktı: dist/pages/<slug>/index.html + kendi assets klasörü.
 * Sayfa başka hiçbir modülün kodunu veya içeriğini yüklemez.
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const buildRoot = path.join(root, 'build-modules')
const distPages = path.join(root, 'dist', 'pages')

const CONTENT_DIR = {
  'dovus-sporlari': 'dovus',
  'tamir-tadilat': 'tamir',
  'cinsel-ve-duygusal-hayat': 'cinsel',
  'savunma-sanayii': 'savunma',
  'doga-ve-hayatta-kalma': 'doga',
  'finans-ve-kariyer': 'finans',
  'stil-ve-saat': 'stil',
  'ates-ve-mutfak': 'mutfak',
  'kondisyon-ve-ilk-yardim': 'kondisyon',
  'mentalite-ve-liderlik': 'mentalite',
}

const { modules } = await import(pathToFileURL(path.join(root, 'src', 'data', 'modules.js')).href)

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const initials = (title) =>
  title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toLocaleUpperCase('tr-TR')

/** Her sitenin kendi simgesi: accent renkli kare + baş harfler (veri URI). */
const favicon = (mod) => {
  const accent = mod.accent || '#c8964f'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${accent}"/><text x="32" y="43" font-family="Georgia,serif" font-size="26" font-weight="700" text-anchor="middle" fill="#0b0b0f">${initials(mod.title)}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const html = (mod) => `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="color-scheme" content="dark light" />
    <meta name="theme-color" content="${mod.accent || '#0a0a0c'}" />
    <meta name="referrer" content="no-referrer" />
    <meta name="description" content="${escapeAttr(mod.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeAttr(mod.title)}" />
    <meta property="og:title" content="${escapeAttr(mod.title)} — ${escapeAttr(mod.subtitle)}" />
    <meta property="og:description" content="${escapeAttr(mod.description)}" />
    <link rel="icon" href="${favicon(mod)}" />
    <link rel="apple-touch-icon" href="../../brand/icon-180.png" />
    <title>${escapeAttr(mod.title)} — ${escapeAttr(mod.subtitle)}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./main.jsx"></script>
  </body>
</html>
`

const main = (mod) => `import { mountModule } from '../../src/standalone.jsx'
import content from '../../src/data/content/deep/${CONTENT_DIR[mod.id]}/index.js'
import meta from './meta.json'

mountModule({ module: meta, content })
`

/** Sayfanın yalnızca kendi meta verisi (başka sayfa verisi pakete girmez). */
const metaFor = (mod) => ({
  id: mod.id,
  index: mod.index,
  title: mod.title,
  subtitle: mod.subtitle,
  tagline: mod.tagline,
  description: mod.description,
  image: mod.image,
  icon: mod.icon,
  accent: mod.accent,
  category: mod.category,
  path: mod.path,
  tags: mod.tags || [],
  stats: mod.stats || [],
})

fs.rmSync(buildRoot, { recursive: true, force: true })
fs.mkdirSync(buildRoot, { recursive: true })

const targets = modules.filter((m) => !m.legacy && CONTENT_DIR[m.id])
let built = 0

// GitHub Pages alt dizininde görsel/bağlantı yolları mutlak olmalı.
const assetBase = process.env.GITHUB_ACTIONS ? '/erkekadaminelkitabi/' : '/'

for (const mod of targets) {
  const dir = CONTENT_DIR[mod.id]
  const work = path.join(buildRoot, mod.id)
  fs.mkdirSync(work, { recursive: true })
  fs.writeFileSync(path.join(work, 'index.html'), html(mod), 'utf8')
  fs.writeFileSync(path.join(work, 'main.jsx'), main(mod), 'utf8')
  fs.writeFileSync(path.join(work, 'meta.json'), JSON.stringify(metaFor(mod), null, 2), 'utf8')

  const result = spawnSync(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'build', '--config', 'vite.module.config.js', '--logLevel', 'warn'],
    {
      cwd: root,
      env: { ...process.env, EA_MODULE_SLUG: mod.id, EA_ASSET_BASE: assetBase },
      stdio: 'inherit',
      shell: process.platform === 'win32',
    },
  )

  if (result.status !== 0) {
    console.error(`✗ ${mod.id} derlenemedi`)
    process.exit(result.status || 1)
  }

  const out = path.join(work, 'out')
  const target = path.join(distPages, mod.id)
  fs.rmSync(target, { recursive: true, force: true })
  fs.mkdirSync(target, { recursive: true })
  fs.cpSync(out, target, { recursive: true })

  const size = fs.statSync(path.join(target, 'index.html')).size
  console.log(`✓ ${mod.id.padEnd(26)} ${size} bayt HTML · bağımsız paket`)
  built++
}

fs.rmSync(buildRoot, { recursive: true, force: true })

console.log(`✓ ${built} bağımsız modül sayfası derlendi`)
