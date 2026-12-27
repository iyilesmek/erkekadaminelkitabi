/**
 * Birleşik yerel depolama katmanı (Web + Capacitor).
 *
 * - Web: `localStorage` (eşzamanlı, basit).
 * - Mobil (Capacitor): `localStorage` + `@capacitor/preferences` aynası.
 *   Preferences (Android SharedPreferences / iOS UserDefaults) uygulama
 *   yeniden başlatıldığında ve WebView önbelleği temizlense bile veriyi korur.
 *
 * Tüm anahtarlar `ea:` ön ekiyle saklanır; kişisel veri (PII) tutulmaz.
 */

let prefs = null
let nativeReady = false

export function isNativeStorage() {
  return nativeReady
}

/** Yerel (mobil) Preferences katmanını başlatır ve eksik anahtarları geri yükler. */
export async function initNativeStorage() {
  if (typeof window === 'undefined') return
  try {
    const core = await import('@capacitor/core')
    if (!core.Capacitor.isNativePlatform()) return
    const mod = await import('@capacitor/preferences')
    prefs = mod.Preferences
    nativeReady = true

    // Cihazda kayıtlı anahtarları localStorage'a geri yükle (yalnızca eksikse).
    const { keys = [] } = (await prefs.keys()) || {}
    for (const key of keys) {
      if (typeof key !== 'string' || !key.startsWith('ea:')) continue
      let localValue = null
      try {
        localValue = window.localStorage.getItem(key)
      } catch {
        localValue = null
      }
      if (localValue != null) continue
      const { value } = await prefs.get({ key })
      if (value != null) {
        try {
          window.localStorage.setItem(key, value)
        } catch {
          /* depolama kapalı */
        }
      }
    }
  } catch {
    /* Preferences yoksa yalnızca localStorage ile devam edilir. */
  }
}

export function readRaw(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeRaw(key, value) {
  const str = value == null ? null : String(value)
  try {
    if (str == null) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, str)
  } catch {
    /* depolama kapalı / dolu */
  }
  if (prefs) {
    const op = str == null ? prefs.remove({ key }) : prefs.set({ key, value: str })
    op.catch(() => {
      /* Preferences yazılamadı; localStorage kopyası yeterli */
    })
  }
}

export function readJson(key, fallback) {
  const raw = readRaw(key)
  if (raw == null) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeJson(key, value) {
  try {
    writeRaw(key, JSON.stringify(value))
  } catch {
    /* serileştirilemeyen değer yoksayılır */
  }
}
