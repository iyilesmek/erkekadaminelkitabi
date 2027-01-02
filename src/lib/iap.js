/**
 * Uygulama İçi Satın Alma (IAP) - "Reklamları Kaldır"
 *
 * Ürün: com.erkekadaminelkitabi.removeads (Tek seferlik / Non-consumable)
 * Fiyat: KDV dahil 499,00 TL (mağaza fiyatı; ekranda mağazanın yerelleştirilmiş
 *        fiyatı gösterilir, alınamazsa "499,00 TL" yedeği kullanılır)
 *
 * Platformlar:
 *   - Android: Google Play Billing 8 (capacitor-plugin-cdv-purchase@13)
 *   - iOS:     Apple StoreKit 2 (iOS 15+)
 *   - Web:     satın alma yoktur; ekranda bilgi gösterilir (mağaza yok)
 *
 * Çevrimdışı / sunucusuz model: sipariş mağaza tarafından doğrulanır; sahiplik
 * `ea:iap:removeads` anahtarıyla cihazda kalıcı tutulur (localStorage +
 * Capacitor Preferences aynası). "Satın Alımları Geri Yükle" mağazadan
 * sahipliği tekrar okur. Kişisel veri toplanmaz.
 */
import { platformInfo } from './appInfo.js'
import { readRaw, writeRaw } from './storage.js'

export const IAP_PRODUCT_ID =
  import.meta.env?.VITE_IAP_REMOVE_ADS_ID || 'com.erkekadaminelkitabi.removeads'
export const IAP_PRODUCT_TYPE = 'non_consumable'
export const IAP_FALLBACK_PRICE = '499,00 TL'
export const IAP_FALLBACK_PRICE_CODE = 'TRY'
export const IAP_OWNED_KEY = 'ea:iap:removeads'
export const IAP_PRICE_NOTE = 'KDV dahil · Tek seferlik satın alma'

/** Cihazda kayıtlı kalıcı sahiplik (senkron okuma; reklam katmanı bunu kullanır). */
export function isRemoveAdsOwned() {
  try {
    return readRaw(IAP_OWNED_KEY) === '1'
  } catch {
    return false
  }
}

let state = {
  owned: isRemoveAdsOwned(),
  native: false,
  available: false,
  initializing: false,
  ready: false,
  busy: false,
  restoring: false,
  price: IAP_FALLBACK_PRICE,
  priceCode: IAP_FALLBACK_PRICE_CODE,
  title: 'Reklamları Kaldır',
  productId: IAP_PRODUCT_ID,
  lastError: '',
}

const listeners = new Set()

export function getIapState() {
  return state
}

export function subscribeIap(fn) {
  listeners.add(fn)
  try {
    fn(state)
  } catch {
    /* yoksay */
  }
  return () => listeners.delete(fn)
}

function setState(patch) {
  state = { ...state, ...patch }
  for (const fn of listeners) {
    try {
      fn(state)
    } catch {
      /* yoksay */
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ea:iap:change', { detail: state }))
    }
  }
}

function markOwned() {
  writeRaw(IAP_OWNED_KEY, '1')
  if (!state.owned) setState({ owned: true, lastError: '' })
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ea:ads:change'))
  }
}

let storeModule = null
let started = false

async function loadPlugin() {
  if (storeModule) return storeModule
  const mod = await import('capacitor-plugin-cdv-purchase')
  storeModule = mod
  return mod
}

/** Ürün fiyatını (yerelleştirilmiş, KDV dahil) mağazadan okur. */
function readProductInfo(store) {
  try {
    const product = store.get(IAP_PRODUCT_ID)
    if (!product) return
    const pricing = product.pricing || product.offers?.[0]?.pricingPhases?.[0]
    const price = pricing?.price
    const priceCode = pricing?.currency || pricing?.priceCode || state.priceCode
    const title = product.title || state.title
    if (price) setState({ price: String(price), priceCode: priceCode || state.priceCode, title })
    if (product.owned) markOwned()
  } catch {
    /* yoksay */
  }
}

/**
 * IAP katmanını başlatır (uygulama açılışında bir kez).
 * Web'de ağ/mağaza çağrısı yapılmaz.
 */
export async function initIap() {
  if (started || typeof window === 'undefined') return false
  started = true
  const { native, platform } = platformInfo()
  setState({ native, owned: state.owned || isRemoveAdsOwned() })

  if (!native) {
    setState({ available: false, ready: true, initializing: false })
    return false
  }

  setState({ initializing: true })
  try {
    const mod = await loadPlugin()
    const { store, ProductType, Platform } = mod
    const storePlatform = platform === 'ios' ? Platform.APPLE_APPSTORE : Platform.GOOGLE_PLAY

    try {
      if (mod.LogLevel && 'verbosity' in store) store.verbosity = mod.LogLevel.QUIET
    } catch {
      /* yoksay */
    }

    store.register({
      id: IAP_PRODUCT_ID,
      type: ProductType.NON_CONSUMABLE,
      platform: storePlatform,
    })

    store
      .when()
      .productUpdated((product) => {
        if (product && product.id === IAP_PRODUCT_ID) readProductInfo(store)
      })
      .approved((transaction) => {
        try {
          if (transaction?.isAcknowledged) {
            transaction.finish()
            return
          }
          transaction.verify()
        } catch {
          /* yoksay */
        }
      })
      .verified((receipt) => {
        try {
          receipt.finish()
        } catch {
          /* yoksay */
        }
      })
      .finished((transaction) => {
        try {
          if (transaction?.products?.some((p) => p.id === IAP_PRODUCT_ID) || transaction?.products?.length === 0) {
            markOwned()
            setState({ busy: false, restoring: false })
          }
        } catch {
          /* yoksay */
        }
      })
      .pending(() => {
        setState({ busy: false, restoring: false, lastError: '' })
      })

    const errors = await store.initialize([storePlatform])
    // initialize, mağaza hesabındaki mevcut sahipliği (StoreKit 2 current
    // entitlements / Play purchases) approved olayıyla yeniden bildirir.
    store.update?.().catch?.(() => {})
    try {
      if (store.owned(IAP_PRODUCT_ID) || store.get(IAP_PRODUCT_ID)?.owned) markOwned()
    } catch {
      /* yoksay */
    }
    readProductInfo(store, mod)
    const initError = Array.isArray(errors) && errors.length ? errors[0] : null
    setState({
      initializing: false,
      ready: true,
      available: !initError || Boolean(store.get(IAP_PRODUCT_ID)),
      lastError: initError ? String(initError.message || initError.code || '') : '',
    })
    return true
  } catch {
    setState({ initializing: false, ready: true, available: false, lastError: 'store-unavailable' })
    return false
  }
}

/** "Reklamları Kaldır" satın alma akışını başlatır. */
export async function purchaseRemoveAds() {
  if (state.owned || isRemoveAdsOwned()) return { ok: true, owned: true }
  const { native } = platformInfo()
  if (!native) return { ok: false, reason: 'web' }
  if (state.busy) return { ok: false, reason: 'busy' }
  setState({ busy: true, lastError: '' })
  try {
    const mod = await loadPlugin()
    const { store } = mod
    const product = store.get(IAP_PRODUCT_ID)
    const offer = product?.getOffer?.() || product?.offers?.[0]
    if (!offer) {
      setState({ busy: false, lastError: 'product-unavailable' })
      return { ok: false, reason: 'unavailable' }
    }
    const error = await store.order(offer)
    if (error) {
      const message = String(error.message || error.code || 'purchase-failed')
      setState({ busy: false, lastError: message })
      return { ok: false, error: message }
    }
    // Onay (approved → verified → finished) olayları markOwned() çağırır.
    return { ok: true, pending: true }
  } catch {
    setState({ busy: false, lastError: 'purchase-failed' })
    return { ok: false, error: 'purchase-failed' }
  }
}

/** "Satın Alımları Geri Yükle" - mağaza hesabındaki sahipliği yeniden okur. */
export async function restorePurchases() {
  const { native } = platformInfo()
  if (!native) return { ok: false, reason: 'web' }
  if (state.restoring) return { ok: false, reason: 'busy' }
  setState({ restoring: true, lastError: '' })
  try {
    const mod = await loadPlugin()
    const { store } = mod
    const error = await store.restorePurchases()
    if (error) {
      const message = String(error.message || error.code || 'restore-failed')
      setState({ restoring: false, lastError: message })
      return { ok: false, error: message }
    }
    let owned = false
    try {
      owned = Boolean(store.owned(IAP_PRODUCT_ID) || store.get(IAP_PRODUCT_ID)?.owned)
    } catch {
      owned = false
    }
    if (owned) markOwned()
    setState({ restoring: false })
    return { ok: true, owned: state.owned || owned }
  } catch {
    setState({ restoring: false, lastError: 'restore-failed' })
    return { ok: false, error: 'restore-failed' }
  }
}
