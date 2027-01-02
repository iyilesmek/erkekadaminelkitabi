import { useEffect, useState } from 'react'
import {
  ADS_CONFIG,
  adsAvailable,
  getAdState,
  removeBanner,
  showBanner,
  subscribeAdState,
} from '../lib/ads.js'
import { platformInfo } from '../lib/appInfo.js'
import { loadAdSenseScript, pushAdSense } from '../lib/adsense.js'

/**
 * Alt banner reklamı (Banner formatı).
 *
 * - Mobil (Capacitor): native AdMob banner'ı (BOTTOM_CENTER, uyarlanabilir,
 *   kişiselleştirilmemiş + aile dostu). Reklamsız modda (satın alma veya
 *   ödüllü gün) kaldırılır.
 * - Web: yalnızca `VITE_ADSENSE_CLIENT` ve `VITE_ADSENSE_SLOT` tanımlıysa
 *   (onaylı AdSense hesabı) sabit alt banner gösterilir. Tanımlı değilse
 *   hiçbir harici istek yapılmaz.
 */
export default function AdBanner() {
  const native = platformInfo().native
  const [adFree, setAdFree] = useState(() => getAdState().adFree)

  useEffect(() => {
    setAdFree(getAdState().adFree)
    return subscribeAdState((s) => setAdFree(s.adFree))
  }, [])

  useEffect(() => {
    if (!native) return undefined
    if (adFree || !ADS_CONFIG.enabled || !ADS_CONFIG.formats.banner) {
      document.documentElement.classList.remove('has-ea-banner')
      removeBanner()
      return undefined
    }
    let cancelled = false
    showBanner().then((shown) => {
      if (!cancelled && shown) document.documentElement.classList.add('has-ea-banner')
    })
    return () => {
      cancelled = true
      document.documentElement.classList.remove('has-ea-banner')
    }
  }, [native, adFree])

  useEffect(() => {
    if (native || adFree || !adsAvailable()) return undefined
    const { client } = ADS_CONFIG.adSense
    loadAdSenseScript(client)
    document.documentElement.classList.add('has-ea-banner')
    const timer = window.setTimeout(pushAdSense, 300)
    return () => {
      window.clearTimeout(timer)
      document.documentElement.classList.remove('has-ea-banner')
    }
  }, [native, adFree])

  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.banner) return null
  if (adFree || native || !adsAvailable()) return null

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
