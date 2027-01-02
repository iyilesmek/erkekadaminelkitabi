/**
 * Reklam katmanı - Aile dostu, kişiselleştirilmemiş, dört format birden.
 *
 * Gelir modeli: Ücretsiz + Reklamlı; isteğe bağlı "Reklamları Kaldır"
 * (Tek seferlik, 499,00 TL KDV dahil) satın alımıyla tüm reklamlar kapanır.
 *
 * Formatlar ve sıklık (kullanıcı tercihi):
 *   - Banner (alt)       : her ekranda sabit alt şerit.
 *   - Geçiş (Interstitial): her 3 sayfa/modül görüntülemede 1, günde en fazla 3.
 *   - Ödüllü (Rewarded)  : kullanıcı isteğiyle; izleyene 24 saat reklamsız
 *                          kullanım (günde en fazla 5 ödüllü reklam).
 *   - Yerel (Native)     : içerik içinde "Sponsorlu" kart; web'de AdSense
 *                          in-article, mobilde birinci taraf "/Reklamı Kaldır"
 *                          kartı (üçüncü taraf native SDK yok).
 *
 * Aile dostu / güvenlik ayarları (değişmez):
 *   - Kişiselleştirilmemiş reklam (`npa: true`), `tagForChildDirectedTreatment:
 *     true`, `tagForUnderAgeOfConsent: true`, `maxAdContentRating: General (G)`.
 *   - Yasak kategoriler (alkol, tütün, kumar/bahis, sohbet/flört, yetişkin,
 *     kişisel bakım/hijyen, faizli finans/kredi ve İslam dininin haram kıldığı
 *     tüm ürün/hizmet/içerikler) AdMob/AdSense panelinde engellenir.
 *   - AD_ID izni yoktur; iOS ATT istenmez.
 *
 * Kimlikler `.env` üzerinden gelir; boşsa test modunda Google test kimlikleri
 * kullanılır, test modu kapalıyken kimlik yoksa SDK başlatılmaz (reklam yok).
 */
import { platformInfo } from './appInfo.js'
import { readRaw, writeRaw } from './storage.js'
import { isRemoveAdsOwned, IAP_PRODUCT_ID } from './iap.js'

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
const num = (value, fallback) => {
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : fallback
}

export const ADS_CONFIG = Object.freeze({
  enabled: bool(env.VITE_ADS_ENABLED, true),
  formats: Object.freeze({
    banner: true,
    interstitial: true,
    rewarded: true,
    native: true,
  }),
  frequency: Object.freeze({
    interstitialEveryNActions: num(env.VITE_ADS_INTERSTITIAL_EVERY, 3),
    maxInterstitialsPerDay: num(env.VITE_ADS_INTERSTITIAL_MAX_PER_DAY, 3),
    maxRewardedPerDay: num(env.VITE_ADS_REWARDED_MAX_PER_DAY, 5),
    rewardedAdFreeHours: num(env.VITE_ADS_REWARDED_FREE_HOURS, 24),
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
    nativeSlot: env.VITE_ADSENSE_NATIVE_SLOT || env.VITE_ADSENSE_SLOT || '',
  }),
  iapProductId: IAP_PRODUCT_ID,
})

/**
 * AdMob/AdSense panelinde engellenecek sabit yasaklı kategoriler.
 * (Uygulama içinde de belge ve kontrol listesi olarak kullanılır.)
 */
export const BLOCKED_AD_CATEGORIES = Object.freeze([
  'Alkol ve alkollü içecekler',
  'Sigara ve tütün ürünleri',
  'Kumar ve bahis (casino, bahis, piyango)',
  'Sohbet ve flört siteleri/uygulamaları',
  'Yetişkin / cinsel içerik ve müstehcenlik',
  'Kişisel bakım ve hijyen (kadın pedi vb.)',
  'Faizli finans, kredi ve tefecilik reklamları',
  'İslam dininin haram kıldığı tüm ürün, hizmet ve içerikler (domuz eti, haram gıda, faizli işlemler, uygunsuz eğlence ve benzeri)',
  'Din ve siyaset (taraflı/çatışmacı içerik)',
  'Kilo verme / zayıflama vaatleri',
  'Şiddet içerikli oyunlar',
])

/* ------------------------------------------------------------------ */
/* Sıklık ve durum (cihazda tutulur; kişisel veri değildir)            */
/* ------------------------------------------------------------------ */

const ACTIONS_KEY = 'ea:ads:actions'
const DAY_KEY = 'ea:ads:day'
const INT_DAY_KEY = 'ea:ads:intToday'
const REW_DAY_KEY = 'ea:ads:rewToday'
const FREE_UNTIL_KEY = 'ea:ads:freeUntil'

function todayKey() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function readInt(key) {
  const n = Number(readRaw(key))
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0
}

function readDayCount(key) {
  if (readRaw(DAY_KEY) !== todayKey()) return 0
  return readInt(key)
}

function bumpDayCount(key) {
  const next = readDayCount(key) + 1
  writeRaw(DAY_KEY, todayKey())
  writeRaw(key, String(next))
  return next
}

/** Ödüllü reklamla kazanılan geçici reklamsızlığın bitiş zamanı (ms). */
export function getRewardedFreeUntil() {
  const value = Number(readRaw(FREE_UNTIL_KEY))
  return Number.isFinite(value) && value > Date.now() ? value : 0
}

/** Reklamlar şu an kapalı mı? (kalıcı satın alma veya geçici ödül) */
export function isAdFree() {
  return isRemoveAdsOwned() || getRewardedFreeUntil() > Date.now()
}

export function isRewardAdFreeActive() {
  return getRewardedFreeUntil() > Date.now()
}

/** Ödüllü reklam ödülü: 24 saat (yapılandırılabilir) reklamsız kullanım. */
export function grantRewardedAdFree(hours = ADS_CONFIG.frequency.rewardedAdFreeHours) {
  const until = Date.now() + Math.max(1, Number(hours) || 24) * 3600 * 1000
  writeRaw(FREE_UNTIL_KEY, String(until))
  emitAdChange()
  return until
}

export function getAdState() {
  const { native } = platformInfo()
  return {
    enabled: ADS_CONFIG.enabled,
    native,
    adFree: isAdFree(),
    owned: isRemoveAdsOwned(),
    freeUntil: getRewardedFreeUntil(),
    banner: ADS_CONFIG.enabled && ADS_CONFIG.formats.banner && !isAdFree(),
    interstitialAvailable: ADS_CONFIG.enabled && ADS_CONFIG.formats.interstitial && native && !isAdFree(),
    rewardedAvailable: ADS_CONFIG.enabled && ADS_CONFIG.formats.rewarded && native && !isAdFree(),
    nativeCard: ADS_CONFIG.enabled && ADS_CONFIG.formats.native && !isAdFree(),
    rewardedLeftToday: Math.max(0, ADS_CONFIG.frequency.maxRewardedPerDay - readDayCount(REW_DAY_KEY)),
    interstitialLeftToday: Math.max(0, ADS_CONFIG.frequency.maxInterstitialsPerDay - readDayCount(INT_DAY_KEY)),
  }
}

export function subscribeAdState(fn) {
  if (typeof window === 'undefined') return () => {}
  const handler = () => fn(getAdState())
  window.addEventListener('ea:ads:change', handler)
  window.addEventListener('ea:iap:change', handler)
  return () => {
    window.removeEventListener('ea:ads:change', handler)
    window.removeEventListener('ea:iap:change', handler)
  }
}

function emitAdChange() {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('ea:ads:change'))
}

/** Reklam kartından / ödül sonrası banner'ı anında kaldırır. */
export async function refreshAdsForEntitlement() {
  if (isAdFree()) {
    await removeBanner()
  }
}

/* ------------------------------------------------------------------ */
/* Kimlik çözümleme                                                    */
/* ------------------------------------------------------------------ */

function resolvedBannerId(platform) {
  if (isAdFree()) return ''
  const configured = platform === 'ios' ? ADS_CONFIG.bannerIds.ios : ADS_CONFIG.bannerIds.android
  if (configured) return configured
  if (ADS_CONFIG.testMode) {
    return platform === 'ios' ? ADMOB_TEST_IDS.bannerIos : ADMOB_TEST_IDS.bannerAndroid
  }
  return ''
}

function resolvedFormatId(kind, platform) {
  if (isAdFree()) return ''
  const configured = kind === 'rewarded' ? ADS_CONFIG.rewardedIds : ADS_CONFIG.interstitialIds
  const value = platform === 'ios' ? configured.ios : configured.android
  if (value) return value
  if (!ADS_CONFIG.testMode) return ''
  if (kind === 'rewarded') {
    return platform === 'ios' ? ADMOB_TEST_IDS.rewardedIos : ADMOB_TEST_IDS.rewardedAndroid
  }
  return platform === 'ios' ? ADMOB_TEST_IDS.interstitialIos : ADMOB_TEST_IDS.interstitialAndroid
}

/** Bu ortamda gösterilebilecek bir reklam var mı (reklamsız mod hariç)? */
export function adsAvailable() {
  if (!ADS_CONFIG.enabled || isAdFree()) return false
  const { platform, native } = platformInfo()
  if (native) return Boolean(resolvedBannerId(platform))
  return Boolean(ADS_CONFIG.adSense.client && ADS_CONFIG.adSense.slot)
}

/** Web'de AdSense in-article (yerel kart) için slot var mı? */
export function adSenseNativeAvailable() {
  if (!ADS_CONFIG.enabled || isAdFree()) return false
  const { native } = platformInfo()
  if (native) return false
  return Boolean(ADS_CONFIG.adSense.client && ADS_CONFIG.adSense.nativeSlot)
}

/* ------------------------------------------------------------------ */
/* Native AdMob                                                        */
/* ------------------------------------------------------------------ */

let admobModule = null
let initialized = false
let bannerShown = false
let interstitialInFlight = false

async function getAdMob() {
  if (admobModule) return admobModule
  const mod = await import('@capacitor-community/admob')
  admobModule = mod?.AdMob ? mod : mod?.default || mod
  return admobModule
}

/** Native AdMob'u aile dostu, kişiselleştirilmemiş ayarlarla başlatır. */
export async function initAds() {
  const { native, platform } = platformInfo()
  if (!native || initialized || !ADS_CONFIG.enabled || isAdFree()) return false
  const anyId =
    resolvedBannerId(platform) ||
    resolvedFormatId('interstitial', platform) ||
    resolvedFormatId('rewarded', platform)
  if (!anyId) return false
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
  if (!native || !ADS_CONFIG.enabled || !ADS_CONFIG.formats.banner || isAdFree()) return false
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
 * Geçiş reklamı (Interstitial).
 * Sıklık: her 3 sayfa görüntülemede 1, günde en fazla 3. Reklamsız modda kapalı.
 * Web'de gösterilmez (AdSense interstitial onayı gerektirir).
 */
export async function showInterstitial({ force = false } = {}) {
  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.interstitial || isAdFree()) return false
  const { native, platform } = platformInfo()
  if (!native) return false
  if (interstitialInFlight) return false
  const adId = resolvedFormatId('interstitial', platform)
  if (!adId) return false
  if (!force && readDayCount(INT_DAY_KEY) >= ADS_CONFIG.frequency.maxInterstitialsPerDay) return false
  interstitialInFlight = true
  try {
    const ok = await initAds()
    if (!ok) return false
    const AdMob = await getAdMob()
    await AdMob.prepareInterstitial({
      adId,
      isTesting: ADS_CONFIG.testMode,
      npa: ADS_CONFIG.nonPersonalized,
    })
    await AdMob.showInterstitial()
    bumpDayCount(INT_DAY_KEY)
    emitAdChange()
    return true
  } catch {
    return false
  } finally {
    interstitialInFlight = false
  }
}

/**
 * Sayfa/modül görüntülemesi kaydı. Her çağrı bir "işlem" sayılır.
 * Her 3. işlemde (ve günlük limit dolmadıysa) geçiş reklamı gösterilir.
 */
export function registerAdAction() {
  const { native } = platformInfo()
  if (!ADS_CONFIG.enabled || !native || isAdFree()) return
  if (!ADS_CONFIG.formats.interstitial) return
  const every = ADS_CONFIG.frequency.interstitialEveryNActions
  if (!every || every <= 0) return
  const actions = readInt(ACTIONS_KEY) + 1
  writeRaw(ACTIONS_KEY, String(actions))
  if (actions % every !== 0) return
  if (readDayCount(INT_DAY_KEY) >= ADS_CONFIG.frequency.maxInterstitialsPerDay) return
  if (typeof window === 'undefined') return
  window.setTimeout(() => {
    showInterstitial().catch(() => {})
  }, 1100)
}

/**
 * Ödüllü reklam (Rewarded) - kullanıcı isteğiyle.
 * Ödül: 24 saat reklamsız kullanım. Günlük en fazla 5 ödüllü reklam.
 * Web'de kullanılamaz (AdSense'te rewarded formatı yoktur).
 */
export async function showRewarded() {
  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.rewarded) {
    return { ok: false, reason: 'disabled' }
  }
  if (isRemoveAdsOwned()) return { ok: false, reason: 'owned' }
  const { native, platform } = platformInfo()
  if (!native) return { ok: false, reason: 'web' }
  if (readDayCount(REW_DAY_KEY) >= ADS_CONFIG.frequency.maxRewardedPerDay) {
    return { ok: false, reason: 'daily-limit' }
  }
  const adId = resolvedFormatId('rewarded', platform)
  if (!adId) return { ok: false, reason: 'unavailable' }
  try {
    const ok = await initAds()
    if (!ok) return { ok: false, reason: 'unavailable' }
    const AdMob = await getAdMob()
    await AdMob.prepareRewardVideoAd({
      adId,
      isTesting: ADS_CONFIG.testMode,
      npa: ADS_CONFIG.nonPersonalized,
    })
    const reward = await AdMob.showRewardVideoAd()
    if (reward) {
      bumpDayCount(REW_DAY_KEY)
      const freeUntil = grantRewardedAdFree()
      return { ok: true, freeUntil }
    }
    return { ok: false, reason: 'not-completed' }
  } catch {
    return { ok: false, reason: 'failed' }
  }
}

/** Ödüllü reklamla reklamsız gün kazanma kısayolu. */
export async function showRewardedForAdFreeDay() {
  return showRewarded()
}

/**
 * Yerel (Native) reklam kartı.
 * Web: AdSense in-article (kimlik varsa) - bileşen tarafından çizilir.
 * Mobil: üçüncü taraf native SDK olmadığından birinci taraf "/Reklamı Kaldır"
 * kartı gösterilir; bu fonksiyon yalnızca formatın açık olup olmadığını söyler.
 */
export function showNative() {
  if (!ADS_CONFIG.enabled || !ADS_CONFIG.formats.native || isAdFree()) return false
  return true
}
