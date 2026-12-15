/**
 * Her modül için GERÇEK bir kaynak klasörü üretir: pages-src/<slug>/
 *
 * football/arabalar nasıl pages-src altında kendi projesi olarak duruyorsa,
 * diğer 10 site de öyle durur: kendi index.html'i, kendi vite config'i,
 * kendi package.json'ı ve kendi meta verisiyle.
 *
 * Bu klasörler bağımsız olarak `npm install && npm run build` ile de derlenebilir.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const { modules } = await import(pathToFileURL(path.join(root, 'src', 'data', 'modules.js')).href)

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
  'uyusturucu-ve-bagimlilik': 'uyusturucu',
  'eril-enerji-ve-maskulanite': 'eril',
  'sohbet-ve-iletisim': 'sohbet',
}

const escapeAttr = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const initials = (title) =>
  title.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toLocaleUpperCase('tr-TR')

const favicon = (mod) => {
  const accent = mod.accent || '#c8964f'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${accent}"/><text x="32" y="43" font-family="Georgia,serif" font-size="26" font-weight="700" text-anchor="middle" fill="#0b0b0f">${initials(mod.title)}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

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

const indexHtml = (mod) => `<!doctype html>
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
    <meta property="og:image" content="/brand/logo-square.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="${favicon(mod)}" />
    <link rel="apple-touch-icon" sizes="180x180" href="/brand/icon-180.png" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="${escapeAttr(mod.title)}" />
    <link rel="manifest" href="/manifest.json" />
    <title>${escapeAttr(mod.title)} — ${escapeAttr(mod.subtitle)}</title>
    <script src="/theme-boot.js"></script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./main.jsx"></script>
  </body>
</html>
`

const mainJsx = (mod) => `/**
 * ${mod.title} — bağımsız site girişi.
 *
 * Kendi içeriğini ve kendi meta verisini yükler; başka sitelerin verisi
 * bu pakete girmez.
 */
import { mountModule } from '../../src/standalone.jsx'
import content from '../../src/data/content/deep/${CONTENT_DIR[mod.id]}/index.js'
import meta from './meta.json'

mountModule({ module: meta, content })
`

const viteConfig = (mod) => `import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * ${mod.title} sitesinin kendi derleme ayarı.
 *
 * Bağımsız derleme:  npm run build
 * Çıktı:             ../../public/${mod.id}
 */
export default defineConfig({
  base: './',
  publicDir: false,
  define: {
    __EA_ASSET_BASE__: JSON.stringify(process.env.EA_ASSET_BASE || '/'),
  },
  plugins: [react()],
  build: {
    outDir: path.resolve('..', '..', 'public', '${mod.id}'),
    emptyOutDir: true,
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1400,
  },
})
`

const packageJson = (mod) => JSON.stringify({
  name: `ea-${mod.id}`,
  private: true,
  version: '1.0.0',
  description: `${mod.title} — bağımsız site`,
  type: 'module',
  scripts: {
    dev: 'vite',
    build: 'vite build',
    preview: 'vite preview',
  },
}, null, 2) + '\n'

const readme = (mod) => `# ${mod.title}

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: \`pages-src/${mod.id}/\`
- Çıktı:  \`public/${mod.id}/\`
- Adres:  \`/${mod.id}/\`
- İçerik: \`src/data/content/deep/${CONTENT_DIR[mod.id]}/\`

## Derleme

Depo kökünden:

\`\`\`bash
npm run build:modules
\`\`\`

Yalnızca bu site:

\`\`\`bash
cd pages-src/${mod.id}
npx vite build
\`\`\`

## Notlar

- İçerik değişince burası otomatik güncellenir (\`npm run build\`).
- Bu klasörü elle düzenlemek yerine \`src/data/content/deep/${CONTENT_DIR[mod.id]}/\` altını düzenle.
`

let count = 0
for (const mod of modules) {
  if (mod.legacy || !CONTENT_DIR[mod.id]) continue

  const dir = path.join(root, 'pages-src', mod.id)
  fs.mkdirSync(dir, { recursive: true })

  fs.writeFileSync(path.join(dir, 'index.html'), indexHtml(mod), 'utf8')
  fs.writeFileSync(path.join(dir, 'main.jsx'), mainJsx(mod), 'utf8')
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(metaFor(mod), null, 2) + '\n', 'utf8')
  fs.writeFileSync(path.join(dir, 'vite.config.js'), viteConfig(mod), 'utf8')
  fs.writeFileSync(path.join(dir, 'package.json'), packageJson(mod), 'utf8')
  fs.writeFileSync(path.join(dir, 'README.md'), readme(mod), 'utf8')

  console.log(`✓ pages-src/${mod.id}/`)
  count++
}

console.log(`✓ ${count} bağımsız site kaynağı hazır`)
