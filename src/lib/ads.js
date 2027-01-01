/**
 * Reklam katmanı - Aile dostu, kişiselleştirilmemiş, yalnızca alt banner.
 *
 * Kullanıcı tercihleri (sabit):
 *   - Reklam var.
 *   - Canlıda yalnızca ALT BANNER gösterilir; geçiş (interstitial), ödüllü
 *     (rewarded) ve yerel (native) formatlar kodda hazırdır ancak sıklık
 *     kuralı gereği KAPALIDIR (`ADS_CONFIG.formats.* = false`).
 *   - Aile dostu mod: kişiselleştirilmemiş reklam (`npa: true`),
 *     `tagForChildDirectedTreatment: true`, `tagForUnderAgeOfConsent: true`,
 *     `maxAdContentRating: General (G)`.
 *   - Hassas kategoriler (alkol, kumar, flört, yetişkin, kişisel bakım,
 *     din/siyaset, kilo verme, şiddet) AdMob/AdSense panelinde engellenir;
 *     ayrıntılı kontrol listesi UYGULAMA_GELISTIRICI.html içindedir.
 *
 * Reklam kimlikleri `.env` üzerinden gelir:
 *   VITE_ADS_ENABLED=1
 *   VITE_ADMOB_TEST_MODE=1            (test reklamları; mağaza öncesi 0 yapın)
 *   VITE_ADMOB_BANNER_ID_ANDROID=...
 *   VITE_ADMOB_BANNER_ID_IOS=...
 *   VITE_ADMOB_INTERSTITIAL_ID_ANDROID / _IOS   (format kapalı)
 *   VITE_ADMOB_REWARDED_ID_ANDROID / _IOS       (format kapalı)
 *   VITE_ADSENSE_CLIENT / VITE_ADSENSE_SLOT     (web; boşsa web'de reklam yok)
 *
 * Kimlik yoksa reklam SDK'sı hiç başlatılmaz; uygulama çevrimdışı çalışmaya
 * devam eder. Hiçbir kişisel veri toplanmaz.
 */
import { platformInfo } from './appInfo.js'

/** Google'ın resmi test kimlikleri (yalnızca test modunda kullanılır). */
export const ADMOB_TEST_IDS = Object.freeze({
  bannerAndroid: 'ca-app-pub-3940256099942544/6300978111',
  bannerIos: 'ca-app-pub-3940256099942544/2934735716',
  interstitialAndroid: 'ca-app-pub-3940256099942544/1033173712',
  interstitialIos: 'ca-app-pub-3940256099942544/4411468910',
  rewardedAndroid: 'ca-app-pub-3940256099942544/5224354917',
  rewardedIos: 'ca-app-pub-3940256099942544/1712485313',
})

const env = import.meta.env || {}
const bool = (value, fallback = false) => {
  if (value === undefined || value === null || value === '') return fallback
  return String(value) !== '0' && String(value).toLowerCase() !== 'false'
}

export const ADS_CONFIG = Object.freeze({
  enabled: bool(env.VITE_ADS_ENABLED, true),
  formats: Object.freeze({
    banner: true,
    // Sıklık kuralı: "Sadece alt banner" - diğer formatlar kapalı.
    interstitial: false,
    rewarded: false,
    native: false,
  }),
  frequency: Object.freeze({
    maxInterstitialsPerDay: 0,
    interstitialEveryNActions: 0,
    maxRewardedPerDay: 0,
  }),
  familyFriendly: true,
  nonPersonalized: true,
  childDirected: true,
  underAgeOfConsent: true,
  maxAdContentRating: 'G',
  testMode: bool(env.VITE_ADMOB_TEST_MODE, Boolean(env.DEV)),
  bannerIds: Object.freeze({
    android: env.VITE_ADMOB_BANNER_ID_ANDROID || '',
    ios: env.VITE_ADMOB_BANNER_ID_IOS || '',
  }),
  interstitialIds: Object.freeze({
    android: env.VITE_ADMOB_INTERSTITIAL_ID_ANDROID || '',
    ios: env.VITE_ADMOB_INTERSTITIAL_ID_IOS || '',
  }),
  rewardedIds: Object.freeze({
    android: env.VITE_ADMOB_REWARDED_ID_ANDROID || '',
    ios: env.VITE_ADMOB_REWARDED_ID_IOS || '',
  }),
  adSense: Object.freeze({
    client: env.VITE_ADSENSE_CLIENT || '',
    slot: env.VITE_ADSENSE_SLOT || '',
  }),
})

/** Engellenen hassas reklam kategorileri (panel kontrol listesiyle eşleşir). */
export const BLOCKED_AD_CATEGORIES = Object.freeze([
  'Alkol',
  'Kumar ve bahis',
  'Flört ve arkadaşlık',
  'Yetişkin / cinsel içerik',
  'Kişisel bakım ve hijyen (kadın pedi vb.)',
  'Din ve siyaset',
  'Kilo verme / zayıflama',
  'Şiddet içerikli oyunlar',
])

function resolvedBannerId(platform) {
  const configured = platform === 'ios' ? ADS_CONFIG.bannerIds.ios : ADS_CONFIG.bannerIds.android
  if (configured) return configured
  if (ADS_CONFIG.testMode) {
    return platform === 'ios' ? ADMOB_TEST_IDS.bannerIos : ADMOB_TEST_IDS.bannerAndroid
  }
  return ''
}

function resolvedFormatId(kind, platform) {
  const configured = kind === 'rewarded' ? ADS_CONFIG.rewardedIds : ADS_CONFIG.interstitialIds
  const value = platform === 'ios' ? configured.ios : configured.android
  if (value) return value
  if (!ADS_CONFIG.testMode) return ''
  if (kind === 'rewarded') {
    return platform === 'ios' ? ADMOB_TEST_IDS.rewardedIos : ADMOB_TEST_IDS.rewardedAndroid
  }
  return platform === 'ios' ? ADMOB_TEST_IDS.interstitialIos : ADMOB_TEST_IDS.interstitialAndroid
}

/** Bu ortamda gösterilecek bir reklam var mı? */
export function adsAvailable() {
  if (!ADS_CONFIG.enabled) return false
  const { platform, native } = platformInfo()
  if (native) return Boolean(resolvedBannerId(platform))
  return Boolean(ADS_CONFIG.adSense.client && ADS_CONFIG.adSense.slot)
}

let admobModule = null
let initialized = false
let bannerShown = false

async function getAdMob() {
  if (admobModule) return admobModule
  const mod = await import('@capacitor-community/admob')
  admobModule = mod?.AdMob ? mod : mod?.default || mod
  return admobModule
}

/** Native AdMob'u aile dostu, kişiselleştirilmemiş ayarlarla başlatır. */
export async function initAds() {
  const { native, platform } = platformInfo()
  if (!native || initialized || !ADS_CONFIG.enabled) return false
  if (!resolvedBannerId(platform)) return false
  try {
    const AdMob = await getAdMob()
    if (!AdMob?.initialize) return false
    await AdMob.initialize({
      initializeForTesting: ADS_CONFIG.testMode,
      tagForChildDirectedTreatment: ADS_CONFIG.childDirected,
      tagForUnderAgeOfConsent: ADS_CONFIG.underAgeOfConsent,
      maxAdContentRating: AdMob.MaxAdContentRating?.General ?? 'General',
    })
    initialized = true
    return true
  } catch {
    return false
  }
}

/** Alt banner'ı gösterir (konum: BOTTOM_CENTER, uyarlanabilir boyut). */
export async function showBanner() {
  const { native, platform } = platformInfo()
  if (!native || !ADS_CONFIG.enabled || !ADS_CONFIG.formats.banner) return false
  const adId = resolvedBannerId(platform)
  if (!adId) return false
  try {
    const ok = await initAds()
    if (!ok) return false
    const AdMob = await getAdMob()
    await AdMob.showBanner({
      adId,
      adSize: AdMob.BannerAdSize?.ADAPTIVE_BANNER ?? 'ADAPTIVE_BANNER',
      position: AdMob.BannerAdPosition?.BOTTOM_CENTER ?? 'BOTTOM_CENTER',
      margin: 0,
      isTesting: ADS_CONFIG.testMode,
      npa: ADS_CONFIG.nonPersonalized,
    })
    bannerShown = true
    return true
  } catch {
    return false
  }
}

export async function hideBanner() {
  if (!platformInfo().native || !bannerShown) return
  try {
    const AdMob = await getAdMob()
    await AdMob.hideBanner()
  } catch {
    /* yoksay */
  }
}

export async function removeBanner() {
  if (!platformInfo().native) return
  bannerShown = false
  try {
    const AdMob = await getAdMob()
    await AdMob.removeBanner()
  } catch {
    /* yoksay */
  }
}

/**
 * Geçiş reklamı - sıklık kuralı "sadece alt banner" olduğu için VARSAYILAN
 * OLARAK KAPALI. İleride açmak için ADS_CONFIG.formats.interstitial = true
 * yapılmalı ve çağıran taraf günlük limiti uygulamalıdır.
 */
export async function showInterstitial() {
  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.interstitial) return false
  const { native, platform } = platformInfo()
  if (!native) return false
  const adId = resolvedFormatId('interstitial', platform)
  if (!adId) return false
  try {
    const ok = await initAds()
    if (!ok) return false
    const AdMob = await getAdMob()
    await AdMob.prepareInterstitial({ adId, isTesting: ADS_CONFIG.testMode, npa: ADS_CONFIG.nonPersonalized })
    await AdMob.showInterstitial()
    return true
  } catch {
    return false
  }
}

/** Ödüllü reklam - aynı şekilde varsayılan olarak kapalıdır. */
export async function showRewarded() {
  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.rewarded) return null
  const { native, platform } = platformInfo()
  if (!native) return null
  const adId = resolvedFormatId('rewarded', platform)
  if (!adId) return null
  try {
    const ok = await initAds()
    if (!ok) return null
    const AdMob = await getAdMob()
    await AdMob.prepareRewardVideoAd({ adId, isTesting: ADS_CONFIG.testMode, npa: ADS_CONFIG.nonPersonalized })
    return await AdMob.showRewardVideoAd()
  } catch {
    return null
  }
}

/** Yerel (native) reklam kartı - varsayılan olarak kapalıdır. */
export function showNative() {
  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.native) return false
  return false
}
