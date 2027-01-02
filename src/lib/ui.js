/** Küçük UI olay yardımcıları (bileşenler arası hafif iletişim). */

/** Ayarlar modalını belirtilen sekmede açar ('report' | 'purchase' | 'appearance' | 'about'). */
export function openSettings(tab = 'report') {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('ea:open-settings', { detail: { tab } }))
}

/** Ayarlar modalından açılma isteklerini dinler. */
export function onOpenSettings(handler) {
  if (typeof window === 'undefined') return () => {}
  const listener = (event) => handler(event?.detail?.tab || 'report')
  window.addEventListener('ea:open-settings', listener)
  return () => window.removeEventListener('ea:open-settings', listener)
}
