import Icon from './Icons'
import { navItems } from '../data/nav'

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-mark">
            <Icon name="ball" size={21} />
          </span>
          <div>
            <strong>Futbol Ansiklopedisi</strong>
            <p>Kurallardan taktiklere, liglerden efsanelere futbolun her yönü.</p>
          </div>
        </div>

        <div className="footer-links">
          {navItems.slice(0, 6).map((item) => (
            <button key={item.id} onClick={() => onNavigate(item.id)}>
              {item.label}
            </button>
          ))}
        </div>

        <div className="footer-note">
          <p>
            Bu uygulama genel futbol kültürü ve öğrenme amacıyla hazırlanmıştır. Sezon
            bilgileri, takım sayıları ve şampiyonluklar zaman içinde değişebilir.
          </p>
          <span>Bilgi · Tutku · Oyun</span>
        </div>
      </div>
    </footer>
  )
}
