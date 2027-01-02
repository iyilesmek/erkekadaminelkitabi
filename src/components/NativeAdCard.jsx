import { useEffect, useRef, useState } from 'react'
import {
  ADS_CONFIG,
  adSenseNativeAvailable,
  getAdState,
  showNative,
  subscribeAdState,
} from '../lib/ads.js'
import { platformInfo } from '../lib/appInfo.js'
import { loadAdSenseScript, pushAdSense } from '../lib/adsense.js'
import { IAP_FALLBACK_PRICE, getIapState, subscribeIap } from '../lib/iap.js'
import { openSettings } from '../lib/ui.js'

/**
 * Yerel (Native) reklam kartı - içerik akışıyla aynı görsel dilde,
 * "Sponsorlu" etiketli, aile dostu kart.
 *
 * - Web + AdSense kimliği tanımlıysa: AdSense in-article (`<ins>`) birimi.
 * - Mobil (veya AdSense tanımsızsa): üçüncü taraf native reklam SDK'sı
 *   (AdMob native formatı Capacitor eklentisinde yoktur) kullanılmaz; bunun
 *   yerine birinci taraf "Reklamları Kaldır" kartı gösterilir.
 *
 * Reklamsız modda (satın alma / ödüllü gün) hiçbir şey çizilmez.
 */
export default function NativeAdCard() {
  const native = platformInfo().native
  const [adState, setAdState] = useState(() => getAdState())
  const [iap, setIap] = useState(() => getIapState())
  const pushed = useRef(false)

  useEffect(() => {
    setAdState(getAdState())
    return subscribeAdState(setAdState)
  }, [])

  useEffect(() => subscribeIap(setIap), [])

  const useAdSense = !native && adSenseNativeAvailable()

  useEffect(() => {
    if (!useAdSense || pushed.current) return undefined
    loadAdSenseScript(ADS_CONFIG.adSense.client)
    const timer = window.setTimeout(() => {
      pushed.current = true
      pushAdSense()
    }, 350)
    return () => window.clearTimeout(timer)
  }, [useAdSense])

  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.native) return null
  if (adState.adFree) return null
  if (!useAdSense && !showNative()) return null

  if (useAdSense) {
    const { client, nativeSlot } = ADS_CONFIG.adSense
    return (
      <aside className="ea-ad-native-card is-adsense" aria-label="Sponsorlu reklam">
        <span className="ea-ad-label">Sponsorlu</span>
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client={client}
          data-ad-slot={nativeSlot}
          data-ad-layout="in-article"
          data-ad-format="fluid"
        />
      </aside>
    )
  }

  const price = iap.price || IAP_FALLBACK_PRICE
  return (
    <aside className="ea-ad-native-card is-house" aria-label="Reklamı kaldır önerisi">
      <span className="ea-ad-label">Sponsorlu</span>
      <div className="ea-ad-native-copy">
        <strong>Reklamları Kaldır</strong>
        <p>
          Tek seferlik <b>{price}</b> (KDV dahil). Tüm reklamlar bu cihazda kalıcı olarak kapanır;
          istediğinizde “Satın Alımları Geri Yükle” ile geri getirebilirsiniz.
        </p>
      </div>
      <button type="button" className="ea-btn ea-ad-native-btn" onClick={() => openSettings('purchase')}>
        İncele
      </button>
    </aside>
  )
}
