import Icon from '../Icon'
import { Blocks } from '../Blocks'
import Dossier from '../Dossier'
import { getImageByFile } from '../../lib/images'
import { asset } from '../../lib/asset'

/** Bir sitenin makale gövdesi: kapak görseli + içerik. */
export default function SiteArticle({ module, content }) {
  if (!content) return <div className="ea-empty">Bu sayfa hazırlanıyor.</div>

  const bannerImage = module.image ? getImageByFile(module.image) : null

  return (
    <div className="st-article">
      {module.image && (
        <figure className="st-banner">
          <img src={asset(module.image)} alt={`${module.title} — temsili görsel`} loading="eager" />
          <figcaption>
            <span>{module.title}</span>
            {bannerImage?.source ? (
              <a href={bannerImage.source} target="_blank" rel="noreferrer noopener">
                Görsel: {bannerImage.license || 'Wikimedia Commons'} <Icon name="ExternalLink" size={10} />
              </a>
            ) : (
              <span>Görsel: Wikimedia Commons</span>
            )}
          </figcaption>
        </figure>
      )}

      {content.parts ? <Dossier parts={content.parts} /> : <Blocks blocks={content.blocks} />}

      <div className="st-article-foot">
        <a href="#top" className="ea-btn ea-btn-ghost">
          <Icon name="ArrowDown" size={15} /> Başa dön
        </a>
      </div>
    </div>
  )
}
