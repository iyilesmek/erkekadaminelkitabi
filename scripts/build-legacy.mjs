import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const publicDir = path.join(root, 'public')
const appsDir = publicDir
const workDir = path.join(root, '.legacy-build', 'arabalar')

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name)
    const d = path.join(dest, entry.name)
    if (entry.isDirectory()) copyDir(s, d)
    else fs.copyFileSync(s, d)
  }
}

function rewriteToRelative(indexPath) {
  let html = fs.readFileSync(indexPath, 'utf8')
  html = html
    .replaceAll('src="/assets/', 'src="./assets/')
    .replaceAll('href="/assets/', 'href="./assets/')
  fs.writeFileSync(indexPath, html, 'utf8')
}

fs.mkdirSync(appsDir, { recursive: true })

// ---------- 1. Futbol ----------
// Önceden derlenmiş çıktı depoda (public/pages/futbol). Dış kaynak varsa yeniden derlenir.
const futbolSources = [
  'C:\\dev\\futbol',
  path.join(root, 'pages-src', 'futbol'),
  path.join(root, 'legacy', 'futbol'),
].filter((p) => fs.existsSync(path.join(p, 'package.json')))
const pagesDir = path.join(publicDir, 'pages')
fs.mkdirSync(pagesDir, { recursive: true })
const futbolTarget = path.join(pagesDir, 'futbol')

if (futbolSources.length) {
  const src = futbolSources[0]
  console.log(`→ futbol kaynağı bulundu: ${src}`)
  try {
    if (fs.existsSync(path.join(src, 'node_modules'))) {
      execSync('npx vite build', { cwd: src, stdio: 'inherit' })
    }
    const dist = path.join(src, 'dist')
    if (fs.existsSync(path.join(dist, 'index.html'))) {
      fs.rmSync(futbolTarget, { recursive: true, force: true })
      copyDir(dist, futbolTarget)
      rewriteToRelative(path.join(futbolTarget, 'index.html'))
      // JS/CSS içindeki kök-göreli /assets/ yollarını da alt dizine çevir.
      const assetDir = path.join(futbolTarget, 'assets')
      if (fs.existsSync(assetDir)) {
        for (const f of fs.readdirSync(assetDir)) {
          if (!f.endsWith('.js') && !f.endsWith('.css')) continue
          const p = path.join(assetDir, f)
          let s = fs.readFileSync(p, 'utf8')
          const before = s
          s = s.split('"/assets/').join('"./assets/')
          s = s.split("'/assets/").join("'./assets/")
          s = s.split('(/assets/').join('(./assets/')
          if (s !== before) fs.writeFileSync(p, s, 'utf8')
        }
      }
      console.log('✓ futbol derlendi → public/pages/futbol')
    } else {
      console.log('• futbol kaynakta dist yok; mevcut kopya korunuyor')
    }
  } catch (err) {
    console.warn('! futbol derlenemedi, mevcut kopya korunuyor:', err.message)
  }
} else {
  console.log('• futbol dış kaynağı yok; public/pages/futbol olduğu gibi korunuyor')
}

// ---------- 2. Arabalar ----------
const carsRoots = [
  'C:\\arabalar',
  path.join(root, 'pages-src', 'arabalar'),
  path.join(root, 'legacy', 'arabalar'),
].filter((p) => fs.existsSync(path.join(p, 'package.json')))
const carsTarget = path.join(pagesDir, 'arabalar')

if (carsRoots.length) {
  const carsRoot = carsRoots[0]
  console.log(`→ arabalar kaynağı bulundu: ${carsRoot}`)
  try {
    fs.rmSync(workDir, { recursive: true, force: true })
    fs.mkdirSync(workDir, { recursive: true })
    copyDir(path.join(carsRoot, 'src'), path.join(workDir, 'src'))
    copyDir(path.join(carsRoot, 'public'), path.join(workDir, 'public'))
    fs.copyFileSync(path.join(carsRoot, 'index.html'), path.join(workDir, 'index.html'))
    fs.copyFileSync(path.join(carsRoot, 'package.json'), path.join(workDir, 'package.json'))

    const appPath = path.join(workDir, 'src', 'App.jsx')
    let app = fs.readFileSync(appPath, 'utf8')
    app = app
      .replace(/import \{[^}]*BrowserRouter[^}]*\} from 'react-router-dom'/, "import { HashRouter, Route, Routes } from 'react-router-dom'")
      .replaceAll('<BrowserRouter>', '<HashRouter>')
      .replaceAll('</BrowserRouter>', '</HashRouter>')
    fs.writeFileSync(appPath, app, 'utf8')

    fs.writeFileSync(
      path.join(workDir, 'vite.config.js'),
      `import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\nexport default defineConfig({ plugins: [react()], base: './' })\n`,
      'utf8',
    )

    const linkDir = path.join(workDir, 'node_modules')
    const sourceModules = path.join(carsRoot, 'node_modules')
    if (!fs.existsSync(linkDir) && fs.existsSync(sourceModules)) {
      fs.symlinkSync(sourceModules, linkDir, 'junction')
    }

    execSync('npx vite build --outDir dist --emptyOutDir', { cwd: workDir, stdio: 'inherit' })
    fs.rmSync(carsTarget, { recursive: true, force: true })
    copyDir(path.join(workDir, 'dist'), carsTarget)
    fs.rmSync(path.join(carsTarget, 'images'), { recursive: true, force: true })

    // Görseller site kökündeki public/images altında durur. Uygulama
    // /arabalar/ altında çalıştığı için kök yolları iki seviye yukarı çevir.
    for (const f of fs.readdirSync(path.join(carsTarget, 'assets'))) {
      if (!f.endsWith('.js') && !f.endsWith('.css')) continue
      const p = path.join(carsTarget, 'assets', f)
      let s = fs.readFileSync(p, 'utf8')
      const before = s
      s = s.split('"/images/').join('"../../images/')
      s = s.split("'/images/").join("'../../images/")
      s = s.split('(/images/').join('(../../images/')
      if (s !== before) fs.writeFileSync(p, s, 'utf8')
    }
    console.log('✓ arabalar derlendi → public/pages/arabalar')
  } catch (err) {
    console.warn('! arabalar derlenemedi, mevcut kopya korunuyor:', err.message)
  }
} else {
  console.log('• arabalar dış kaynağı yok; public/pages/arabalar olduğu gibi korunuyor')
}

// ---------- 3. Araba görselleri (varsa) ----------
const carImages = 'C:\\arabalar\\public\\images'
if (fs.existsSync(carImages)) {
  copyDir(carImages, path.join(publicDir, 'images'))
  console.log('✓ araba görselleri → public/images')
} else {
  console.log('• araba görselleri zaten depoda (public/images)')
}
