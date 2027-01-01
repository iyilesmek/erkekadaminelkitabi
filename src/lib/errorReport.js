/**
 * "Hata Bildir" yardımcıları.
 *
 * Form verisi yalnızca cihazda birleştirilir; sunucuya otomatik gönderim
 * yoktur. Kullanıcı "E-posta ile gönder"e basınca cihazın e-posta uygulaması
 * hazır konu + gövde ile açılır; "Kopyala" yedeği panoya kopyalar.
 */
import { APP_NAME, APP_VERSION, APP_VERSION_CODE, platformInfo } from './appInfo.js'
import { SUPPORT_EMAIL } from './contact.js'

export const ERROR_REPORT_EMAIL = SUPPORT_EMAIL
export const MAX_REPORT_LENGTH = 4000
export const MIN_REPORT_LENGTH = 10

/** Rapor gövdesini başlık bilgileriyle birlikte üretir. */
export function buildErrorReport({ message, module = '', source = '' }) {
  const platform = platformInfo()
  const clean = String(message || '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, MAX_REPORT_LENGTH)
  const subject = `[Hata Bildirimi] ${APP_NAME} ${APP_VERSION} - ${platform.label}`
  const lines = [
    '--- Hata Bildirimi ---',
    `Uygulama: ${APP_NAME}`,
    `Sürüm: ${APP_VERSION} (${APP_VERSION_CODE})`,
    `Platform: ${platform.label}`,
  ]
  if (module) lines.push(`Bölüm: ${module}`)
  lines.push(`Tarih: ${new Date().toISOString()}`)
  if (source) lines.push(`Kaynak: ${source}`)
  lines.push('', '--- Açıklama ---', clean, '', `İletişim: ${ERROR_REPORT_EMAIL}`)
  const body = lines.join('\n')
  return {
    subject,
    body,
    mailto: `mailto:${ERROR_REPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    plain: `${subject}\n\n${body}`,
  }
}

/** Panoya kopyalama: Clipboard API (zaman aşımlı) + eski WebView için textarea yedeği. */
export async function copyToClipboard(text) {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      // İzin diyaloğu veya kısıtlı WebView'da Promise asılı kalabilir: 1,2 sn sonra yedeğe düş.
      const ok = await Promise.race([
        navigator.clipboard.writeText(text).then(
          () => true,
          () => false,
        ),
        new Promise((resolve) => {
          window.setTimeout(() => resolve(false), 1200)
        }),
      ])
      if (ok) return true
    }
  } catch {
    /* yedek yola düş */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    ta.style.pointerEvents = 'none'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

/** Uygulamanın içinde bulunduğu sayfayı/bölümü kısa bir etiketle döndürür. */
export function currentScreenLabel() {
  try {
    const el = document.querySelector('h1')
    const title = el?.textContent?.trim()
    const path = window.location.pathname || '/'
    return `${title ? `${title} - ` : ''}${path}`.slice(0, 160)
  } catch {
    return ''
  }
}
