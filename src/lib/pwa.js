/**
 * PWA kurulum yardımcısı (auth/admin yok → kısıtlama yok).
 *
 * `beforeinstallprompt` olayını yakalar, kurulum düğmesinin görünürlüğünü
 * yönetir. Kullanıcı reddederse düğme bir süre gizlenir; tekrar dayatmaz.
 */

import { isNative } from './mobile.js'

let deferredPrompt = null
const listeners = new Set()

const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches ||
  window.navigator.standalone === true

/** PWA kurulum istemi yalnızca web'de anlamlıdır; mobil pakette gizlenir. */
export const pwaEnabled = () =>
  !isNative() && String(import.meta.env.VITE_ENABLE_PWA_INSTALL ?? '1') !== '0'

function emit() {
  for (const fn of listeners) fn(state())
}

export function state() {
  return {
    canInstall: Boolean(deferredPrompt) && pwaEnabled() && !isStandalone(),
    installed: isStandalone(),
  }
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

let wired = false

export function initInstallPrompt() {
  if (wired || typeof window === 'undefined') return
  wired = true

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferredPrompt = event
    emit()
  })

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    emit()
  })
}

export async function promptInstall() {
  if (!deferredPrompt) return 'unavailable'
  const event = deferredPrompt
  deferredPrompt = null
  emit()
  try {
    event.prompt()
    const choice = await event.userChoice
    return choice?.outcome === 'accepted' ? 'accepted' : 'dismissed'
  } catch {
    return 'dismissed'
  }
}
