/**
 * Sürüm senkronizasyonu (tek kaynak: package.json -> Android + iOS + web).
 *
 *   node scripts/version-sync.mjs            -> senkronlar
 *   node scripts/version-sync.mjs --check    -> yalnızca kontrol eder (CI)
 *
 * Kurallar:
 *  - Semver: package.json "version" (ör. 1.0.5)
 *  - Android versionName = semver, versionCode = major*10000 + minor*100 + patch
 *    (1.0.5 -> 10005). VERSION_CODE ortam değişkeni verilirse o kullanılır.
 *  - iOS CFBundleShortVersionString = semver, CFBundleVersion = versionCode
 *  - public/version.json: web + mobil OTA güncelleme bildirimi
 *  - capacitor.config.json: appId / webDir / server.url yok kontrolü
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const checkOnly = process.argv.includes('--check')

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const semver = String(pkg.version || '1.0.0')
const match = semver.match(/^(\d+)\.(\d+)\.(\d+)/)
if (!match) {
  console.error(`✗ package.json version semver değil: ${semver}`)
  process.exit(1)
}
const [, major, minor, patchNum] = match.map(Number)
const versionCode = process.env.VERSION_CODE
  ? Number(process.env.VERSION_CODE)
  : major * 10000 + minor * 100 + patchNum

const problems = []
const updates = []

function patch(file, transform, label) {
  const full = path.join(root, file)
  if (!fs.existsSync(full)) return false
  const before = fs.readFileSync(full, 'utf8')
  const after = transform(before)
  if (after === before) return true
  if (checkOnly) {
    problems.push(`${label || file} senkron değil (beklenen sürüm ${semver} / ${versionCode})`)
  } else {
    fs.writeFileSync(full, after, 'utf8')
    updates.push(label || file)
  }
  return true
}

// 1) Android app/build.gradle
patch(
  'android/app/build.gradle',
  (src) =>
    src
      .replace(/versionCode\s+\d+/, `versionCode ${versionCode}`)
      .replace(/versionName\s+"[^"]*"/, `versionName "${semver}"`),
  'android/app/build.gradle',
)

// 2) iOS Info.plist
patch(
  'ios/App/App/Info.plist',
  (src) =>
    src
      .replace(
        /(<key>CFBundleShortVersionString<\/key>\s*<string>)[^<]*(<\/string>)/,
        `$1${semver}$2`,
      )
      .replace(/(<key>CFBundleVersion<\/key>\s*<string>)[^<]*(<\/string>)/, `$1${versionCode}$2`),
  'ios/App/App/Info.plist',
)

// 2b) iOS Xcode projesi (MARKETING_VERSION / CURRENT_PROJECT_VERSION)
patch(
  'ios/App/App.xcodeproj/project.pbxproj',
  (src) =>
    src
      .replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${semver};`)
      .replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${versionCode};`),
  'ios/App/App.xcodeproj/project.pbxproj',
)

// 3) Mağaza referans dosyaları (senkron kalmalı)
patch(
  'Android Sürümü/build.gradle',
  (src) =>
    src
      .replace(/versionCode\s+\d+/, `versionCode ${versionCode}`)
      .replace(/versionName\s+"[^"]*"/, `versionName "${semver}"`),
  'Android Sürümü/build.gradle',
)

// 3b) Apple Store Sürümü/Info.plist referansı
patch(
  'Apple Store Sürümü/Info.plist',
  (src) =>
    src
      .replace(
        /(<key>CFBundleShortVersionString<\/key>\s*<string>)[^<]*(<\/string>)/,
        `$1${semver}$2`,
      )
      .replace(/(<key>CFBundleVersion<\/key>\s*<string>)[^<]*(<\/string>)/, `$1${versionCode}$2`),
  'Apple Store Sürümü/Info.plist',
)

// 4) public/version.json (web + OTA manifesti)
const versionJsonPath = path.join(root, 'public', 'version.json')
let existingVersion = {}
try {
  existingVersion = JSON.parse(fs.readFileSync(versionJsonPath, 'utf8'))
} catch {
  existingVersion = {}
}
const sameVersion = existingVersion.version === semver && Number(existingVersion.versionCode) === versionCode
const releasedAt = sameVersion && existingVersion.releasedAt
  ? existingVersion.releasedAt
  : new Date().toISOString().slice(0, 10)
const keepOta =
  existingVersion.ota && existingVersion.ota.version === semver ? existingVersion.ota : null
const versionJson = {
  name: 'Erkek Adamın El Kitabı',
  version: semver,
  versionCode,
  releasedAt,
  webUrl: 'https://erkekadaminelkitabi.pages.dev',
  privacyUrl: 'https://erkekadaminelkitabi.pages.dev/privacy-policy.html',
  supportEmail: 'nehirdijital.dev@gmail.com',
  ota: keepOta,
}
const versionJsonText = JSON.stringify(versionJson, null, 2) + '\n'
const beforeVersionJson = fs.existsSync(versionJsonPath) ? fs.readFileSync(versionJsonPath, 'utf8') : ''
if (beforeVersionJson !== versionJsonText) {
  if (checkOnly) {
    const current = (() => {
      try {
        return JSON.parse(beforeVersionJson)
      } catch {
        return {}
      }
    })()
    if (Number(current.versionCode) !== versionCode || current.version !== semver) {
      problems.push(`public/version.json senkron değil (beklenen ${semver} / ${versionCode})`)
    }
  } else {
    fs.writeFileSync(versionJsonPath, versionJsonText, 'utf8')
    updates.push('public/version.json')
  }
}

// 5) capacitor.config.json güvenlik kontrolleri
const capPath = path.join(root, 'capacitor.config.json')
if (!fs.existsSync(capPath)) {
  problems.push('capacitor.config.json yok')
} else {
  const cap = JSON.parse(fs.readFileSync(capPath, 'utf8'))
  if (!cap.webDir) problems.push('capacitor.config.json: webDir boş')
  if (cap.server && (cap.server.url || cap.server.hostname)) {
    problems.push('capacitor.config.json: server.url / server.hostname TANIMLI olmamalı (bağımsız mobil paket)')
  }
  if (cap.appId !== 'com.erkekadaminelkitabi') {
    problems.push(`capacitor.config.json: appId beklenen com.erkekadaminelkitabi, bulunan ${cap.appId}`)
  }
  const webDir = path.join(root, cap.webDir || 'dist')
  if (!fs.existsSync(path.join(webDir, 'index.html'))) {
    problems.push(`${cap.webDir || 'dist'}/index.html yok - önce npm run build`)
  }
}

// 6) Paket içine gömülü site sayfaları (dist/<slug>/index.html)
const sites = [
  'futbol',
  'arabalar',
  'dovus-sporlari',
  'tamir-tadilat',
  'cinsel-ve-duygusal-hayat',
  'savunma-sanayii',
  'doga-ve-hayatta-kalma',
  'finans-ve-kariyer',
  'stil-ve-saat',
  'ates-ve-mutfak',
  'kondisyon-ve-ilk-yardim',
  'mentalite-ve-liderlik',
  'uyusturucu-ve-bagimlilik',
  'eril-enerji-ve-maskulanite',
  'sohbet-ve-iletisim',
]
const missing = sites.filter((s) => !fs.existsSync(path.join(root, 'dist', s, 'index.html')))
if (missing.length) problems.push(`dist içinde eksik site: ${missing.join(', ')}`)

// 7) Gizlilik politikası tek kanonik dosya
if (!fs.existsSync(path.join(root, 'public', 'privacy-policy.html'))) {
  problems.push('public/privacy-policy.html yok')
}

if (problems.length) {
  console.error('✗ Sürüm / mobil yapılandırma sorunları:')
  for (const p of problems) console.error('  - ' + p)
  process.exit(1)
}

if (updates.length) console.log('✓ güncellendi: ' + updates.join(', '))
console.log(`✓ sürüm senkron: ${semver} (versionCode ${versionCode}) · webDir=dist · ${sites.length + 1} sayfa gömülü`)
