import { Blocks } from '../Blocks'
import Dossier from '../Dossier'
import { asset } from '../../lib/asset'

/** Bir sitenin makale gövdesi: kapak görseli + içerik. */
export default function SiteArticle({ module, content }) {
  if (!content) return <div className="ea-empty">Bu sayfa hazırlanıyor.</div>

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
