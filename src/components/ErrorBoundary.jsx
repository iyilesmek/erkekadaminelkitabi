import { Component } from 'react'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../lib/contact'

/**
 * Hata sınırı (Error Boundary).
 *
 * Bir bileşen çökerse tüm sayfanın beyaz ekrana düşmesini engeller;
 * kullanıcıya Türkçe bir mesaj ve "Yeniden dene" / "Ana sayfa" yolu sunar.
 * Hata ayrıntısı konsola yazılır; kişisel veri içermez.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
    this.handleReset = this.handleReset.bind(this)
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // Ayrıntılar yalnızca geliştirme konsolunda; üretimde hassas bilgi sızmaz.
    if (import.meta.env.DEV) {
      console.error('[EA] Beklenmeyen hata:', error?.message || error)
      if (info?.componentStack) console.error(info.componentStack)
    }
  }

  handleReset() {
    this.setState({ hasError: false })
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'auto' })
  }

  render() {
    if (!this.state.hasError) return this.props.children

    const title = this.props.title || 'Bir şeyler ters gitti'

    return (
      <div className="ea-error-screen" role="alert" aria-live="assertive">
        <div className="ea-error-card">
          <p className="ea-error-kicker">Beklenmeyen hata</p>
          <h1>{title}</h1>
          <p>
            Sayfa yüklenirken bir sorun oluştu. İçerik kaybolmadı; aşağıdaki
            düğmeyle yeniden deneyebilir veya sayfa dizinine dönebilirsiniz.
          </p>
          <p className="ea-error-contact">
            Sorun devam ederse: <a href={SUPPORT_MAILTO}>{SUPPORT_EMAIL}</a>
          </p>
          <div className="ea-error-actions">
            <button type="button" className="ea-btn" onClick={this.handleReset}>
              Yeniden dene
            </button>
            <a className="ea-btn ea-btn-ghost" href="/">
              Ana sayfa
            </a>
          </div>
        </div>
      </div>
    )
  }
}
