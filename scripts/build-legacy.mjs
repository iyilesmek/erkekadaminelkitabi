import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const publicDir = path.join(root, 'public')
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

// ---------- 1. Futbol (hash routed, already built) ----------
const futbolDist = 'C:\\dev\\futbol\\dist'
const futbolTarget = path.join(publicDir, 'futbol')
if (fs.existsSync(futbolDist)) {
  fs.rmSync(futbolTarget, { recursive: true, force: true })
  copyDir(futbolDist, futbolTarget)
  // Assets are referenced with a leading slash; the static host serves the
  // legacy app from /futbol/, so rewrite them to relative paths.
  const indexPath = path.join(futbolTarget, 'index.html')
  let html = fs.readFileSync(indexPath, 'utf8')
  html = html.replaceAll('src="/assets/', 'src="./assets/').replaceAll('href="/assets/', 'href="./assets/')
  fs.writeFileSync(indexPath, html, 'utf8')
  console.log('✓ futbol kopyalandı → public/futbol')
} else {
  console.warn('! futbol dist bulunamadı, atlandı')
}

// ---------- 2. Arabalar (patched to HashRouter, rebuilt isolated) ----------
const carsRoot = 'C:\\arabalar'
fs.rmSync(workDir, { recursive: true, force: true })
fs.mkdirSync(workDir, { recursive: true })
copyDir(path.join(carsRoot, 'src'), path.join(workDir, 'src'))
copyDir(path.join(carsRoot, 'public'), path.join(workDir, 'public'))
fs.copyFileSync(path.join(carsRoot, 'index.html'), path.join(workDir, 'index.html'))
fs.copyFileSync(path.join(carsRoot, 'package.json'), path.join(workDir, 'package.json'))

// Keep the original untouched; patch only the isolated copy.
const appPath = path.join(workDir, 'src', 'App.jsx')
let app = fs.readFileSync(appPath, 'utf8')
app = app
  .replace(/import \{[^}]*BrowserRouter[^}]*\} from 'react-router-dom'/, "import { HashRouter, Route, Routes } from 'react-router-dom'")
  .replaceAll('<BrowserRouter>', '<HashRouter>')
  .replaceAll('</BrowserRouter>', '</HashRouter>')
fs.writeFileSync(appPath, app, 'utf8')

fs.writeFileSync(
  path.join(workDir, 'vite.config.js'),
  `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()], base: './' })
`,
  'utf8',
)

console.log('→ arabalar izole kopyası derleniyor…')
execSync('npx vite build --outDir dist --emptyOutDir', { cwd: workDir, stdio: 'inherit' })

const arabaTarget = path.join(publicDir, 'arabalar')
fs.rmSync(arabaTarget, { recursive: true, force: true })
copyDir(path.join(workDir, 'dist'), arabaTarget)
// The car app references /images/... absolutely; images are served from the
// platform root (public/images), so drop the duplicate copy.
fs.rmSync(path.join(arabaTarget, 'images'), { recursive: true, force: true })
console.log('✓ arabalar derlendi → public/arabalar')

// Car images are referenced with absolute /images/... paths from the app.
const carImages = path.join(carsRoot, 'public', 'images')
if (fs.existsSync(carImages)) {
  copyDir(carImages, path.join(publicDir, 'images'))
  console.log('✓ araba görselleri → public/images')
}
