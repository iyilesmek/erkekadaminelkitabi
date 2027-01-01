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
import { ADS_CONFIG } from '../lib/ads'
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

/**
 * Ayarlar modalı: Hata Bildir (zorunlu), Görünüm ve Hakkında sekmeleri.
 *
 * "Hata Bildir" formu; uygulama adı, sürüm ve platform bilgisini otomatik
 * ekler; raporu `nehirdijital.dev@gmail.com` adresine mailto ile hazırlar ve
 * panoya kopyalama yedeği sunar. Çift tıklama kilidi, boş mesaj kontrolü ve
 * toast bildirimi vardır.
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
  const toastTimer = useRef(0)
  const submitTimer = useRef(0)
  const dialogRef = useDialog({ open, onClose, initialFocusSelector: '[data-autofocus="true"]' })

  const platform = useMemo(() => platformInfo(), [])

  useEffect(() => {
    if (open) {
      setTab(initialTab)
      setError('')
      setToast({ message: '', tone: 'ok' })
    }
  }, [open, initialTab])

  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimer.current)
      window.clearTimeout(submitTimer.current)
    }
  }, [])

  const showToast = (text, tone = 'ok') => {
    setToast({ message: text, tone })
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast({ message: '', tone: 'ok' }), 3800)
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

  const handleClose = () => {
    if (isSubmitting) return
    onClose?.()
  }

  if (!open) return null

  const bannerOn = ADS_CONFIG.enabled && ADS_CONFIG.formats.banner
  const adText = bannerOn
    ? 'Bu uygulama kişiselleştirilmemiş, aile dostu reklam gösterir (yalnızca alt banner). Hassas reklam kategorileri engellenmiştir.'
    : 'Bu sürümde reklam gösterilmez.'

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
