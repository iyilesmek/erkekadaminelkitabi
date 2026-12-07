import { useEffect } from 'react'
import Icon from './Icon'
import { getInventory, formatNumber } from '../lib/stats'
import { pageHref } from '../lib/asset'

export default function ContentStats({ open, onClose }) {
  const { rows, totals } = getInventory()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="ea-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="ea-stats-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ea-stats-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="ea-stats-head">
          <div>
            <span className="ea-kicker">İçerik envanteri</span>
            <h2 id="ea-stats-title">12 dikey · tek çatı</h2>
            <p>Tüm modüllerin güncel bölüm ve kelime sayıları, tek yerde.</p>
          </div>
          <button className="ea-stats-close" onClick={onClose} aria-label="Paneli kapat">
            <Icon name="X" size={18} />
          </button>
        </header>

        <div className="ea-stats-totals">
          <div><strong>{totals.modules}</strong><span>modül</span></div>
          <div><strong>{formatNumber(totals.chapters)}</strong><span>bölüm</span></div>
          <div><strong>{formatNumber(totals.words)}</strong><span>kelime</span></div>
          <div><strong>{formatNumber(totals.minutes)}</strong><span>dakika okuma</span></div>
          <div><strong>{rows.length}</strong><span>bağımsız sayfa</span></div>
        </div>

        <div className="ea-stats-table" role="table" aria-label="Modül bazında içerik sayıları">
          <div className="ea-stats-row is-head" role="row">
            <span role="columnheader">Modül</span>
            <span role="columnheader">Bölüm</span>
            <span role="columnheader">Kelime</span>
            <span role="columnheader">Okuma</span>
          </div>

          {rows.map((row) => (
            <a
              key={row.id}
              href={pageHref(row.id)}
              className={`ea-stats-row${row.legacy ? ' is-app' : ''}`}
              role="row"
              onClick={onClose}
            >
              <span className="ea-stats-name" role="cell">
                <i className="ea-stats-icon" style={{ '--row-accent': row.accent }}>
                  <Icon name={row.icon} size={15} />
                </i>
                <span>
                  <strong>{row.title}</strong>
                  <small>{row.subtitle}</small>
                </span>
              </span>

              {row.legacy ? (
                <span className="ea-stats-app" role="cell">
                  <Icon name="ExternalLink" size={11} /> gömülü uygulama
                </span>
              ) : (
                <>
                  <span role="cell" data-label="Bölüm">{row.chapters}</span>
                  <span role="cell" data-label="Kelime">{formatNumber(row.words)}</span>
                  <span role="cell" data-label="Okuma">~{row.minutes} dk</span>
                </>
              )}
            </a>
          ))}
        </div>

        <footer className="ea-stats-foot">
          <Icon name="Info" size={13} />
          <span>
            Sayılar modül içeriklerinden otomatik hesaplanır (200 kelime ≈ 1 dakika).
            Her sayfa kendi adresinde bağımsız bir uygulama olarak açılır.
          </span>
        </footer>
      </div>
    </div>
  )
}
