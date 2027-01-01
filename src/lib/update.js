/**
 * Canlı güncelleme (OTA) ve sürüm kontrol katmanı.
 *
 * Web:
 *   - `version.json` ile yayındaki sürüm karşılaştırılır.
 *   - Yeni sürüm varsa ekranın altında "Yeni sürüm hazır - Yenile" şeridi çıkar.
 *   - Service worker yeni kabuğu almışsa tek tıkla sayfa yenilenir.
 *
 * Mobil (Android / iOS):
 *   - Gömülü paket her zaman çevrimdışı çalışır; bu katman yalnızca internet
 *     varken arka planda çalışır.
 *   - `version.json` içindeki `ota` alanı (url + sha256) doluysa
 *     @capgo/capacitor-updater paketi arka planda indirir, doğrular ve
 *     uygulamanın SONRAKİ açılışında etkinleştirir (`next`).
 *   - İnternet yoksa, manifest yoksa veya imza/checksum tutmazsa sessizce
 *     mevcut gömülü paketle devam edilir; kullanıcıya hata gösterilmez.
 *
 * Telemetri yoktur: Capgo `statsUrl` boştur, hiçbir cihaz/kullanıcı kimliği
 * gönderilmez.
 */
import { APP_VERSION, APP_VERSION_CODE, platformInfo } from './appInfo.js'
import { asset, isNativeRuntime } from './asset.js'

const SHOWN_KEY = 'ea:update:notified:'
const UPDATE_BAR_ID = 'ea-update-bar'
const SITE_URL = String(import.meta.env.VITE_SITE_URL || 'https://erkekadaminelkitabi.pages.dev').replace(/\/$/, '')
// Native kabukta sayfa https://localhost (veya capacitor://localhost) üzerinden
// açılır; güncelleme manifesti bu yüzden MUTLAK uzak adresten okunmalıdır.
const VERSION_URL =
  import.meta.env.VITE_VERSION_URL ||
  (isNativeRuntime() ? `${SITE_URL}/version.json` : asset('/version.json'))

export function parseVersion(value) {
  const m = String(value || '').match(/^(\d+)\.(\d+)\.(\d+)/)
  if (!m) return null
  return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]) }
}

export function isNewerVersion(remote, local) {
  const r = parseVersion(remote)
  const l = parseVersion(local)
  if (!r || !l) return false
  if (r.major !== l.major) return r.major > l.major
  if (r.minor !== l.minor) return r.minor > l.minor
  return r.patch > l.patch
}

function showUpdateBar(message, actionLabel, onAction) {
  if (typeof document === 'undefined') return
  let bar = document.getElementById(UPDATE_BAR_ID)
  if (!bar) {
    bar = document.createElement('div')
    bar.id = UPDATE_BAR_ID
    bar.className = 'ea-update-bar'
    bar.setAttribute('role', 'status')
    bar.setAttribute('aria-live', 'polite')
    document.body.appendChild(bar)
  }
  bar.textContent = ''
  const span = document.createElement('span')
  span.textContent = message
  bar.appendChild(span)
  if (actionLabel) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'ea-update-bar-btn'
    btn.textContent = actionLabel
    btn.addEventListener('click', () => {
      try {
        onAction?.()
      } finally {
        if (bar && bar.parentNode) bar.remove()
      }
    })
    bar.appendChild(btn)
  }
  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'ea-update-bar-close'
  close.setAttribute('aria-label', 'Bildirimi kapat')
  close.textContent = '×'
  close.addEventListener('click', () => bar?.remove())
  bar.appendChild(close)
}

async function fetchVersionManifest() {
  const url = `${VERSION_URL}${VERSION_URL.includes('?') ? '&' : '?'}t=${Date.now()}`
  const res = await fetch(url, { cache: 'no-store', credentials: 'omit' })
  if (!res.ok) throw new Error(`version.json: ${res.status}`)
  return res.json()
}

/** Native OTA: yeni paketi indir ve bir sonraki açılışta etkinleştir. */
async function tryNativeOta(manifest) {
  const ota = manifest?.ota
  if (!ota?.url || !ota?.version) return 'no-ota'
  if (!isNewerVersion(ota.version, APP_VERSION) && !(Number(ota.versionCode) > APP_VERSION_CODE)) {
    return 'up-to-date'
  }
  const shownKey = `${SHOWN_KEY}${ota.version}`
  try {
    if (window.localStorage.getItem(shownKey) === '1') return 'already-notified'
  } catch {
    /* yoksay */
  }

  try {
    const mod = await import('@capgo/capacitor-updater')
    const CapacitorUpdater = mod.CapacitorUpdater || mod.default
    if (!CapacitorUpdater) return 'plugin-missing'

    const bundle = await CapacitorUpdater.download({
      url: ota.url,
      version: String(ota.version),
      ...(ota.checksum ? { checksum: ota.checksum } : {}),
    })

    // next(): paketi hemen yeniden yüklemeden bir sonraki açılışta etkinleştir.
    await CapacitorUpdater.next({ id: bundle.id })
    try {
      window.localStorage.setItem(shownKey, '1')
    } catch {
      /* yoksay */
    }
    showUpdateBar(
      `Yeni sürüm (${ota.version}) indirildi. Uygulama bir sonraki açılışta güncellenecek.`,
      '',
      null,
    )
    return 'downloaded'
  } catch {
    // Ağ, checksum veya izin hatası: sessizce mevcut sürümle devam et.
    return 'ota-failed'
  }
}

let started = false

/**
 * Web ve mobil için tek giriş noktası. Asla reddetmez (reject etmez);
 * tüm hatalar sessizce yutulur.
 */
export async function checkForUpdate() {
  const native = platformInfo().native
  try {
    const manifest = await fetchVersionManifest()
    if (!manifest || typeof manifest !== 'object') return 'invalid'

    if (native) return await tryNativeOta(manifest)

    // Web: yayındaki sürüm uygulamadan yeniyse kullanıcıya bilgi ver.
    const remoteNewer =
      isNewerVersion(manifest.version, APP_VERSION) ||
      (Number.isFinite(Number(manifest.versionCode)) && Number(manifest.versionCode) > APP_VERSION_CODE)
    if (remoteNewer) {
      showUpdateBar('Yeni sürüm yayında.', 'Yenile', () => window.location.reload())
      return 'update-available'
    }
    return 'up-to-date'
  } catch {
    // Çevrimdışı: hata gösterme, mevcut paketle devam et.
    return 'offline'
  }
}

/**
 * Mobil pakette Capgo'nun "paket sağlıklı açıldı" bildirimi. Çağrılmazsa
 * plugin bir sonraki açılışta indirilen paketi geri alabilir.
 */
export async function notifyNativeUpdaterReady() {
  if (!platformInfo().native) return
  try {
    const mod = await import('@capgo/capacitor-updater')
    const CapacitorUpdater = mod.CapacitorUpdater || mod.default
    await CapacitorUpdater?.notifyAppReady?.()
  } catch {
    /* eklenti yoksa yoksay */
  }
}

/** Uygulama açılışında bir kez çalıştırılır. */
export function initUpdateLayer() {
  if (started || typeof window === 'undefined') return
  started = true
  notifyNativeUpdaterReady().finally(() => {
    // İlk açılışta arayüz hazır olsun diye kısa gecikmeyle kontrol et.
    window.setTimeout(() => {
      checkForUpdate()
    }, 1200)
  })
}
