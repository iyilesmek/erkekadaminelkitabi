/**
 * `npx cap sync` sonrası Capacitor'ın ürettiği boilerplate podspec dosyalarındaki
 * üçüncü taraf örnek e-postalarını tek geçerli geliştirici adresine çevirir.
 * (Bu dosyalar her sync'te yeniden üretildiği için sync'ten hemen sonra çağrılır.)
 */
import fs from 'node:fs'
import path from 'node:path'

const EMAIL = 'nehirdijital.dev@gmail.com'
const targets = [
  'ios/capacitor-cordova-ios-plugins/CordovaPlugins.podspec',
  'ios/capacitor-cordova-ios-plugins/CordovaPluginsResources.podspec',
  'ios/capacitor-cordova-ios-plugins/CordovaPluginsStatic.podspec',
]
let changed = 0
for (const rel of targets) {
  const file = path.join(process.cwd(), rel)
  if (!fs.existsSync(file)) continue
  const before = fs.readFileSync(file, 'utf8')
  const after = before
    .replace(/hi@example\.com/g, EMAIL)
    .replace(/hi@ionicframework\.com/g, EMAIL)
    .replace(/Kapasitor Generator|Capacitor Generator/g, 'Nehir Dijital')
  if (after !== before) {
    fs.writeFileSync(file, after, 'utf8')
    changed++
  }
}
console.log(`✓ generated podspec e-posta normalizasyonu: ${changed} dosya`)
