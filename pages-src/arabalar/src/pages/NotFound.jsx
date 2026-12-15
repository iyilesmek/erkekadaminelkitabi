import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'

export function NotFound() {
  return (
    <div className="empty-state">
      <span className="empty-orb"><Icon name="CircleHelp" size={40} /></span>
      <h1>Sayfa bulunamadı.</h1>
      <p>Adres yanlış olabilir veya içerik taşınmış olabilir.</p>
      <Link className="button button-primary" to="/">
        Ana sayfaya dön <Icon name="ArrowRight" size={17} />
      </Link>
    </div>
  )
}
