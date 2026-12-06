/**
 * Statik varlık yolunu Vite base'ine göre çözer.
 * `/images/x.jpg` → `/erkekadaminelkitabi/images/x.jpg` (GitHub Pages alt dizini)
 */
export function asset(path) {
  if (!path) return path
  if (/^(https?:|data:|blob:)/.test(path)) return path
  const base = import.meta.env.BASE_URL || '/'
  return base.replace(/\/$/, '') + '/' + String(path).replace(/^\//, '')
}
