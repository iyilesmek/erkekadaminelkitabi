import { useEffect } from 'react'
import { ADS_CONFIG, adsAvailable, removeBanner, showBanner } from '../lib/ads.js'
import { platformInfo } from '../lib/appInfo.js'

let adSenseScriptRequested = false

function loadAdSenseScript(client) {
  if (typeof document === 'undefined' || adSenseScriptRequested) return
  adSenseScriptRequested = true
  const existing = document.querySelector('script[data-ea-adsense]')
  if (existing) return
  const script = document.createElement('script')
  script.async = true
  script.crossOrigin = 'anonymous'
  script.dataset.eaAdsense = '1'
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`
  document.head.appendChild(script)
}

/**
 * Alt banner reklamı.
 *
 * - Mobil (Capacitor): native AdMob banner'ı (BOTTOM_CENTER, uyarlanabilir,
 *   kişiselleştirilmemiş + aile dostu). DOM'a eklemez; içerik alt boşluk
 *   `html.has-ea-banner` sınıfıyla korunur.
 * - Web: yalnızca `VITE_ADSENSE_CLIENT` ve `VITE_ADSENSE_SLOT` tanımlıysa
 *   (onaylı AdSense hesabı) sabit alt banner gösterilir. Tanımlı değilse
 *   hiçbir harici istek yapılmaz.
 *
 * Geçiş / ödüllü / yerel formatlar sıklık kuralı gereği kapalıdır.
 */
export default function AdBanner() {
  const native = platformInfo().native

  useEffect(() => {
    if (!native || !ADS_CONFIG.enabled || !ADS_CONFIG.formats.banner) return undefined
    let cancelled = false
    showBanner().then((shown) => {
      if (!cancelled && shown) document.documentElement.classList.add('has-ea-banner')
    })
    return () => {
      cancelled = true
      document.documentElement.classList.remove('has-ea-banner')
      removeBanner()
    }
  }, [native])

  useEffect(() => {
    if (native || !adsAvailable()) return undefined
    const { client } = ADS_CONFIG.adSense
    loadAdSenseScript(client)
    const push = () => {
      try {
        if (document.querySelector('.ea-ad-banner ins.adsbygoogle')) {
          ;(window.adsbygoogle = window.adsbygoogle || []).push({})
        }
      } catch {
        /* reklam engelleyici veya ağ hatası: yoksay */
      }
    }
    document.documentElement.classList.add('has-ea-banner')
    const timer = window.setTimeout(push, 300)
    return () => {
      window.clearTimeout(timer)
      document.documentElement.classList.remove('has-ea-banner')
    }
  }, [native])

  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.banner) return null
  if (native || !adsAvailable()) return null

  const { client, slot } = ADS_CONFIG.adSense
  return (
    <aside className="ea-ad-banner" aria-label="Reklam">
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  )
}
