import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon'
import { useDialog } from '../lib/useDialog'
import { THEMES } from '../lib/theme'
import { asset } from '../lib/asset'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../lib/contact'
import {
  APP_NAME,
  APP_VERSION,
  APP_VERSION_CODE,
  DEVELOPER_LOCATION,
  DEVELOPER_NAME,
  platformInfo,
} from '../lib/appInfo'
import { ADS_CONFIG, getAdState, showRewarded, subscribeAdState } from '../lib/ads'
import {
  IAP_FALLBACK_PRICE,
  IAP_PRICE_NOTE,
  getIapState,
  purchaseRemoveAds,
  restorePurchases,
  subscribeIap,
} from '../lib/iap'
import {
  buildErrorReport,
  copyToClipboard,
  currentScreenLabel,
  ERROR_REPORT_EMAIL,
  MAX_REPORT_LENGTH,
  MIN_REPORT_LENGTH,
} from '../lib/errorReport'

const TABS = [
  { id: 'report', label: 'Hata Bildir', icon: 'Bug' },
  { id: 'purchase', label: 'Reklamı Kaldır', icon: 'Megaphone' },
  { id: 'appearance', label: 'Görünüm', icon: 'Palette' },
  { id: 'about', label: 'Hakkında', icon: 'Info' },
]

function Toast({ message, tone }) {
  if (!message) return null
  return (
    <div className={`ea-toast ${tone === 'error' ? 'is-error' : 'is-ok'}`} role="status" aria-live="polite">
      <Icon name={tone === 'error' ? 'AlertTriangle' : 'Check'} size={15} />
      <span>{message}</span>
    </div>
  )
}

function remainingText(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  if (h > 0) return `${h} sa ${m} dk`
  return `${Math.max(1, m)} dk`
}

/**
 * Ayarlar modalı: Hata Bildir, Reklamı Kaldır (IAP), Görünüm, Hakkında.
 *
 * "Reklamı Kaldır": 499,00 TL KDV dahil, tek seferlik (non-consumable).
 * Satın alma Google Play Billing / Apple StoreKit üzerinden yapılır; "Satın
 * Alımları Geri Yükle" mağaza hesabındaki sahipliği yeniden okur. Ödüllü
 * reklam izleyerek 24 saat reklamsız kullanım da (mobilde) mümkündür.
 */
export default function SettingsModal({
  open,
  onClose,
  theme,
  setTheme,
  bluelight,
  toggleBluelight,
  initialTab = 'report',
}) {
  const [tab, setTab] = useState(initialTab)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [toast, setToast] = useState({ message: '', tone: 'ok' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [iap, setIap] = useState(() => getIapState())
  const [adState, setAdState] = useState(() => getAdState())
  const [rewardBusy, setRewardBusy] = useState(false)
  const toastTimer = useRef(0)
  const submitTimer = useRef(0)
  const clockTimer = useRef(0)
  const dialogRef = useDialog({ open, onClose, initialFocusSelector: '[data-autofocus="true"]' })

  const platform = useMemo(() => platformInfo(), [])

  useEffect(() => {
    if (open) {
      setTab(initialTab)
      setError('')
      setToast({ message: '', tone: 'ok' })
    }
  }, [open, initialTab])

  useEffect(() => subscribeIap(setIap), [])

  useEffect(() => {
    setAdState(getAdState())
    return subscribeAdState(setAdState)
  }, [])

  // Ödüllü reklamsız süre sayacı (sadece sekme açıkken)
  useEffect(() => {
    if (!open || tab !== 'purchase') return undefined
    clockTimer.current = window.setInterval(() => setAdState(getAdState()), 30000)
    return () => window.clearInterval(clockTimer.current)
  }, [open, tab])

  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimer.current)
      window.clearTimeout(submitTimer.current)
      window.clearInterval(clockTimer.current)
    }
  }, [])

  const showToast = (text, tone = 'ok') => {
    setToast({ message: text, tone })
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast({ message: '', tone: 'ok' }), 4200)
  }

  const releaseSubmit = () => {
    window.clearTimeout(submitTimer.current)
    submitTimer.current = window.setTimeout(() => setIsSubmitting(false), 1400)
  }

  const validate = () => {
    const clean = message.trim()
    if (!clean) {
      setError('Lütfen hatayı kısaca açıklayın. Boş mesaj gönderilemez.')
      return null
    }
    if (clean.length < MIN_REPORT_LENGTH) {
      setError(`Açıklama en az ${MIN_REPORT_LENGTH} karakter olmalı.`)
      return null
    }
    return clean
  }

  const handleSendMail = () => {
    if (isSubmitting) return
    const clean = validate()
    if (!clean) return
    setError('')
    setIsSubmitting(true)
    const report = buildErrorReport({ message: clean, source: currentScreenLabel() })
    try {
      window.location.href = report.mailto
      showToast('E-posta uygulaması açılıyor. Rapor hazır konu ve gövdeyle geldi.')
    } catch {
      showToast('E-posta uygulaması açılamadı. Raporu kopyalayıp gönderebilirsiniz.', 'error')
    }
    releaseSubmit()
  }

  const handleCopy = async () => {
    if (isSubmitting) return
    const clean = validate()
    if (!clean) return
    setError('')
    setIsSubmitting(true)
    const report = buildErrorReport({ message: clean, source: currentScreenLabel() })
    const ok = await copyToClipboard(report.plain)
    if (ok) showToast('Hata raporu panoya kopyalandı. E-posta uygulamasına yapıştırabilirsiniz.')
    else showToast('Panoya kopyalanamadı. Lütfen metni seçip elle kopyalayın.', 'error')
    releaseSubmit()
  }

  const handleBuy = async () => {
    if (iap.busy || iap.owned) return
    const result = await purchaseRemoveAds()
    if (result.ok && result.owned) {
      showToast('Reklamlar kaldırıldı. Teşekkürler!')
      return
    }
    if (result.ok && result.pending) {
      showToast('Satın alma işlemi mağazada onaylanıyor...')
      return
    }
    if (result.reason === 'web') {
      showToast('Satın alma yalnızca Google Play / App Store uygulamasında kullanılabilir.', 'error')
      return
    }
    if (result.reason === 'unavailable') {
      showToast('Ürün mağazada henüz yayında değil. Lütfen daha sonra tekrar deneyin.', 'error')
      return
    }
    showToast('Satın alma tamamlanamadı. Lütfen tekrar deneyin.', 'error')
  }

  const handleRestore = async () => {
    if (iap.restoring) return
    const result = await restorePurchases()
    if (result.ok && result.owned) {
      showToast('Satın alım geri yüklendi. Reklamlar kaldırıldı.')
      return
    }
    if (result.ok && !result.owned) {
      showToast('Bu mağaza hesabında “Reklamları Kaldır” satın alımı bulunamadı.', 'error')
      return
    }
    if (result.reason === 'web') {
      showToast('Geri yükleme yalnızca mobil uygulamada kullanılabilir.', 'error')
      return
    }
    showToast('Geri yükleme başarısız oldu. Lütfen tekrar deneyin.', 'error')
  }

  const handleRewarded = async () => {
    if (rewardBusy || adState.adFree) return
    setRewardBusy(true)
    const result = await showRewarded()
    setRewardBusy(false)
    if (result.ok) {
      showToast('Ödüllü reklam tamamlandı: 24 saat reklamsız kullanım aktif.')
    } else if (result.reason === 'daily-limit') {
      showToast('Bugün için ödüllü reklam limitine ulaşıldı.', 'error')
    } else if (result.reason === 'web') {
      showToast('Ödüllü reklam yalnızca mobil uygulamada kullanılabilir.', 'error')
    } else if (result.reason !== 'not-completed') {
      showToast('Ödüllü reklam şu anda gösterilemiyor.', 'error')
    }
  }

  const handleClose = () => {
    if (isSubmitting) return
    onClose?.()
  }

  if (!open) return null

  const formatsText = [
    ADS_CONFIG.formats.banner ? 'banner' : null,
    ADS_CONFIG.formats.interstitial ? 'geçiş' : null,
    ADS_CONFIG.formats.rewarded ? 'ödüllü' : null,
    ADS_CONFIG.formats.native ? 'yerel' : null,
  ]
    .filter(Boolean)
    .join(', ')
  const adText = ADS_CONFIG.enabled
    ? `Bu uygulama kişiselleştirilmemiş, aile dostu reklam gösterir (${formatsText}). Yasaklı/hassas reklam kategorileri engellenmiştir.`
    : 'Bu sürümde reklam gösterilmez.'

  const price = iap.price || IAP_FALLBACK_PRICE
  const freeMinutes = adState.freeUntil ? Math.round((adState.freeUntil - Date.now()) / 60000) : 0
  const canReward = ADS_CONFIG.enabled && ADS_CONFIG.formats.rewarded && iap.native && !adState.adFree

  return (
    <div className="ea-modal-backdrop ea-settings-backdrop" onClick={handleClose} role="presentation">
      <div
        ref={dialogRef}
        className="ea-settings-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Ayarlar"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="ea-settings-head">
          <div>
            <span className="ea-settings-kicker">Ayarlar</span>
            <h2>{APP_NAME}</h2>
          </div>
          <button type="button" className="ea-settings-close" onClick={handleClose} aria-label="Ayarları kapat">
            <Icon name="X" size={18} />
          </button>
        </header>

        <div className="ea-settings-tabs" role="tablist" aria-label="Ayar bölümleri">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`ea-settings-tab ${tab === t.id ? 'is-active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              <Icon name={t.icon} size={15} />
              {t.label}
              {t.id === 'purchase' && iap.owned && <Icon name="Check" size={13} />}
            </button>
          ))}
        </div>

        <div className="ea-settings-body" role="tabpanel">
          {tab === 'report' && (
            <section className="ea-settings-section" aria-label="Hata Bildir">
              <p className="ea-settings-lead">
                Bir hata, eksik bilgi veya bozuk sayfa mı buldunuz? Aşağıya yazın; uygulama adı, sürüm ve
                platform bilgisi rapora otomatik eklenir.
              </p>

              <dl className="ea-settings-facts">
                <div><dt>Uygulama</dt><dd>{APP_NAME}</dd></div>
                <div><dt>Sürüm</dt><dd>{APP_VERSION} ({APP_VERSION_CODE})</dd></div>
                <div><dt>Platform</dt><dd>{platform.label}</dd></div>
                <div><dt>Gönderilecek adres</dt><dd>{ERROR_REPORT_EMAIL}</dd></div>
              </dl>

              <label className="ea-settings-label" htmlFor="ea-error-message">
                Hata açıklaması <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="ea-error-message"
                data-autofocus="true"
                className="ea-settings-textarea"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value.slice(0, MAX_REPORT_LENGTH))
                  if (error) setError('')
                }}
                placeholder="Örn: Futbol bölümünde arama yapınca sonuçlar boş geliyor..."
                rows={6}
                maxLength={MAX_REPORT_LENGTH}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'ea-error-message-error' : 'ea-error-message-hint'}
              />
              <div className="ea-settings-hint-row">
                <span id="ea-error-message-hint" className="ea-settings-hint">
                  En az {MIN_REPORT_LENGTH} karakter. Kişisel bilgi yazmayın.
                </span>
                <span className="ea-settings-counter">{message.length}/{MAX_REPORT_LENGTH}</span>
              </div>
              {error && (
                <p id="ea-error-message-error" className="ea-settings-error" role="alert">
                  <Icon name="AlertTriangle" size={14} /> {error}
                </p>
              )}

              <div className="ea-settings-actions">
                <button
                  type="button"
                  className="ea-btn ea-settings-primary"
                  onClick={handleSendMail}
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  <Icon name="Send" size={15} /> {isSubmitting ? 'Hazırlanıyor...' : 'E-posta ile gönder'}
                </button>
                <button
                  type="button"
                  className="ea-btn ea-btn-ghost"
                  onClick={handleCopy}
                  disabled={isSubmitting}
                >
                  <Icon name="Copy" size={15} /> Kopyala
                </button>
                <a className="ea-btn ea-btn-ghost" href={SUPPORT_MAILTO}>
                  <Icon name="MessageCircle" size={15} /> Destek
                </a>
              </div>
              <p className="ea-settings-note">
                Rapor cihazınızdan otomatik gönderilmez; e-posta uygulamanız açılır ve siz gönderirsiniz.
                İsterseniz kopyalayıp <strong>{SUPPORT_EMAIL}</strong> adresine yapıştırabilirsiniz.
              </p>
            </section>
          )}

          {tab === 'purchase' && (
            <section className="ea-settings-section" aria-label="Reklamı Kaldır">
              {iap.owned ? (
                <div className="ea-iap-owned">
                  <span className="ea-iap-owned-badge"><Icon name="CheckCircle2" size={16} /> Reklamlar kaldırıldı</span>
                  <p>
                    “Reklamları Kaldır” satın alımınız etkin. Bu cihazda hiçbir reklam (banner, geçiş,
                    ödüllü, yerel) gösterilmiyor. Teşekkürler!
                  </p>
                </div>
              ) : adState.adFree ? (
                <div className="ea-iap-owned is-temp">
                  <span className="ea-iap-owned-badge"><Icon name="Clock" size={16} /> Geçici reklamsız mod</span>
                  <p>
                    Ödüllü reklamla kazandığınız reklamsız süre devam ediyor: yaklaşık{' '}
                    <strong>{remainingText(Math.max(0, adState.freeUntil - Date.now()))}</strong> kaldı.
                  </p>
                </div>
              ) : (
                <div className="ea-iap-offer">
                  <span className="ea-iap-kicker">Tek seferlik satın alma</span>
                  <div className="ea-iap-price-row">
                    <strong className="ea-iap-price">{price}</strong>
                    <span className="ea-iap-price-note">{IAP_PRICE_NOTE}</span>
                  </div>
                  <ul className="ea-iap-benefits">
                    <li><Icon name="Check" size={13} /> Banner, geçiş, ödüllü ve yerel reklamlar tamamen kapanır</li>
                    <li><Icon name="Check" size={13} /> Kalıcıdır; uygulama silinip kurulsa da geri yüklenebilir</li>
                    <li><Icon name="Check" size={13} /> Tüm modüller ve içerik zaten ücretsizdir; ek kilit yoktur</li>
                  </ul>
                </div>
              )}

              <div className="ea-settings-actions">
                {!iap.owned && (
                  <button
                    type="button"
                    className="ea-btn ea-settings-primary ea-iap-buy"
                    onClick={handleBuy}
                    disabled={iap.busy || !iap.native}
                    aria-busy={iap.busy}
                  >
                    <Icon name="ShieldCheck" size={15} /> {iap.busy ? 'İşleniyor...' : `Reklamları Kaldır · ${price}`}
                  </button>
                )}
                <button
                  type="button"
                  className="ea-btn ea-btn-ghost"
                  onClick={handleRestore}
                  disabled={iap.restoring || !iap.native}
                >
                  <Icon name="RotateCcw" size={15} /> {iap.restoring ? 'Geri yükleniyor...' : 'Satın Alımları Geri Yükle'}
                </button>
              </div>

              {!iap.native && (
                <p className="ea-settings-note">
                  Satın alma ve geri yükleme yalnızca <strong>Google Play</strong> (Android) veya{' '}
                  <strong>App Store</strong> (iOS) uygulamasında kullanılabilir. Web sürümünde reklamlar
                  yalnızca reklam ortağı üzerinden (tanımlıysa) gösterilir.
                </p>
              )}
              {iap.native && !iap.available && !iap.initializing && !iap.owned && (
                <p className="ea-settings-note">
                  Mağaza bağlantısı şu anda kurulamadı. İnternet bağlantınızı kontrol edip tekrar deneyin;
                  ürün mağazada yayındaysa fiyat ve satın alma burada görünür.
                </p>
              )}

              {canReward && (
                <>
                  <div className="ea-settings-divider" />
                  <p className="ea-settings-subtitle">Ödüllü reklamla reklamsız gün</p>
                  <button
                    type="button"
                    className="ea-btn ea-btn-ghost ea-iap-reward"
                    onClick={handleRewarded}
                    disabled={rewardBusy || adState.rewardedLeftToday <= 0 || freeMinutes > 0}
                  >
                    <Icon name="Play" size={15} />{' '}
                    {rewardBusy
                      ? 'Reklam yükleniyor...'
                      : adState.rewardedLeftToday <= 0
                        ? 'Bugünkü ödüllü limit doldu'
                        : `Kısa reklam izle · 24 saat reklamsız (bugün ${adState.rewardedLeftToday} hak)`}
                  </button>
                  <p className="ea-settings-note">
                    Ödüllü reklam isteğe bağlıdır; izlemezseniz hiçbir şey değişmez. Reklamlar her zaman
                    kişiselleştirilmemiş ve aile dostudur.
                  </p>
                </>
              )}

              <div className="ea-settings-divider" />
              <p className="ea-settings-note">{adText}</p>
              <p className="ea-settings-note">
                Ödeme Google Play / App Store hesabınız üzerinden alınır; kart bilgileriniz uygulamaya
                girilmez. Fiyat mağazada KDV dahil olarak gösterilir.
              </p>
            </section>
          )}

          {tab === 'appearance' && (
            <section className="ea-settings-section" aria-label="Görünüm">
              <p className="ea-settings-lead">Tema ve okuma konforu tercihleri yalnızca bu cihazda saklanır.</p>
              <p className="ea-settings-subtitle">Tema</p>
              <div className="ea-settings-themes">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`ea-settings-theme ${theme === t.id ? 'is-active' : ''}`}
                    onClick={() => setTheme(t.id)}
                    aria-pressed={theme === t.id}
                  >
                    <span className={`ea-theme-swatch swatch-${t.id}`} aria-hidden="true"><i /><i /><i /></span>
                    <span>
                      <strong>{t.label}</strong>
                      <small>{t.hint}</small>
                    </span>
                    {theme === t.id && <Icon name="Check" size={15} />}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={`ea-settings-toggle ${bluelight ? 'is-on' : ''}`}
                onClick={toggleBluelight}
                aria-pressed={bluelight}
              >
                <span className="ea-settings-toggle-copy">
                  <strong>Mavi ışık filtresi</strong>
                  <small>Ekranı gece için ısıtır</small>
                </span>
                <span className={`ea-switch ${bluelight ? 'is-on' : ''}`} aria-hidden="true"><i /></span>
              </button>
            </section>
          )}

          {tab === 'about' && (
            <section className="ea-settings-section" aria-label="Hakkında">
              <dl className="ea-settings-facts">
                <div><dt>Uygulama</dt><dd>{APP_NAME}</dd></div>
                <div><dt>Sürüm</dt><dd>{APP_VERSION} ({APP_VERSION_CODE})</dd></div>
                <div><dt>Platform</dt><dd>{platform.label}</dd></div>
                <div><dt>Geliştirici</dt><dd>{DEVELOPER_NAME} · {DEVELOPER_LOCATION}</dd></div>
                <div><dt>E-posta</dt><dd><a href={SUPPORT_MAILTO}>{SUPPORT_EMAIL}</a></dd></div>
              </dl>
              <p className="ea-settings-note">{adText}</p>
              <p className="ea-settings-note">
                {ADS_CONFIG.enabled
                  ? 'Reklamlar kişiselleştirilmemiştir; reklam kimliği izleme amacıyla kullanılmaz. Ayrıntılar gizlilik politikasında.'
                  : 'Uygulama reklamsız ve izlemesizdir.'}
              </p>
              <div className="ea-settings-links">
                <a className="ea-btn ea-btn-ghost" href={asset('/privacy-policy.html')}>
                  <Icon name="Shield" size={15} /> Gizlilik Politikası
                </a>
                <a className="ea-btn ea-btn-ghost" href={asset('/destek/')}>
                  <Icon name="HelpCircle" size={15} /> Destek
                </a>
              </div>
            </section>
          )}
        </div>

        <Toast message={toast.message} tone={toast.tone} />
      </div>
    </div>
  )
}
