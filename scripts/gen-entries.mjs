import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const entriesDir = path.join(root, 'entries')

const modules = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'modules.json'), 'utf8'))

const html = (mod) => `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#0a0a0c" />
    <meta name="description" content="${mod.description.replace(/"/g, '&quot;')}" />
    <link rel="icon" type="image/png" sizes="32x32" href="/brand/icon-32.png" />
    <link rel="icon" type="image/png" sizes="64x64" href="/brand/icon-64.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/brand/icon-180.png" />
    <title>${mod.title} · Erkek Adamın El Kitabı</title>
  </head>
  <body>
    <div id="root" data-module="${mod.id}"></div>
    <script type="module" src="/src/entry-module.jsx"></script>
  </body>
</html>
`

fs.mkdirSync(entriesDir, { recursive: true })

let count = 0
for (const mod of modules) {
  if (mod.legacy) continue
  fs.writeFileSync(path.join(entriesDir, `${mod.id}.html`), html(mod), 'utf8')
  count++
}

console.log(`✓ ${count} bağımsız sayfa girişi üretildi`)
