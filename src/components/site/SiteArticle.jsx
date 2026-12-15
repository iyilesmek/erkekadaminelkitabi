import { Blocks } from '../Blocks'
import Dossier from '../Dossier'
import { asset } from '../../lib/asset'
import Icon from '../Icon'

/** Bir sitenin makale gövdesi: kapak görseli + içerik. */
export default function SiteArticle({ module, content }) {
  if (!content) {
    return (
      <div className="ea-state">
        <Icon name="Info" size={26} />
        <strong>Bu sayfa henüz yayına hazır değil</strong>
        <p>İçerik hazırlanıyor. Şimdilik diğer sayfalara göz atabilirsin.</p>
        <a className="ea-btn ea-btn-ghost" href="/">Sayfa dizini</a>
      </div>
    )
  }

  return (
    <div className="st-article">
      {module.image && (
        <figure className="st-banner">
          <img src={asset(module.image)} alt={`${module.title} — temsili görsel`} loading="eager" />
        </figure>
      )}

      {content.parts ? <Dossier parts={content.parts} /> : <Blocks blocks={content.blocks} />}

      <div className="st-article-foot">
        <a href="#top" className="ea-btn ea-btn-ghost">
          Başa dön
        </a>
      </div>
    </div>
  )
}
