/**
 * Uygulama kimliği (tek kaynak).
 *
 * Sürüm bilgisi derleme sırasında vite.config.js içindeki `define` bloğuyla
 * package.json'dan gömülür; böylece arayüz ile mağaza sürümü her zaman aynıdır.
 */

export const APP_NAME = 'Erkek Adamın El Kitabı'
export const DEVELOPER_NAME = 'Nehir Dijital'
export const DEVELOPER_LOCATION = 'Ankara, Türkiye'

export const APP_VERSION =
  typeof __EA_APP_VERSION__ === 'string' && __EA_APP_VERSION__ ? __EA_APP_VERSION__ : '1.0.5'

export const APP_VERSION_CODE =
  typeof __EA_APP_VERSION_CODE__ === 'number' ? __EA_APP_VERSION_CODE__ : 10005

/** Capacitor köprüsü üzerinden platform bilgisi (senkron; web'de "web"). */
export function platformInfo() {
  try {
    const cap = typeof window !== 'undefined' ? window.Capacitor : null
    if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()) {
      const platform = typeof cap.getPlatform === 'function' ? String(cap.getPlatform()) : 'native'
      if (platform === 'android') return { platform: 'android', label: 'Mobil - Android', native: true }
      if (platform === 'ios') return { platform: 'ios', label: 'Mobil - iOS', native: true }
      return { platform, label: `Mobil - ${platform}`, native: true }
    }
  } catch {
    /* yoksay */
  }
  return { platform: 'web', label: 'Web', native: false }
}

export function appInfoLine() {
  const p = platformInfo()
  return `${APP_NAME} ${APP_VERSION} (${APP_VERSION_CODE}) - ${p.label}`
}
