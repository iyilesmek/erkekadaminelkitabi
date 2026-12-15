import { Link, useParams } from 'react-router-dom'
import { models } from '../data/models'
import { Icon } from '../components/Icon'
import { ModelPhoto, ModelPhotoCredit } from '../components/ModelPhoto'
import { PageHeader } from '../components/PageHeader'

export function ModelDetail() {
  const { id } = useParams()
  const model = models.find((item) => item.id === id)

  if (!model) {
    return (
      <div className="empty-state">
        <Icon name="CircleHelp" size={38} />
        <h1>Model bulunamadı.</h1>
        <p>Model kütüphanesine dönüp tekrar deneyebilirsin.</p>
        <Link className="button button-primary" to="/modeller">Model kütüphanesi</Link>
      </div>
    )
  }

  const related = models.filter((item) => item.bodyType === model.bodyType && item.id !== model.id).slice(0, 4)

  return (
    <div>
      <Link to="/modeller" className="back-link"><Icon name="ArrowLeft" size={16} /> Model kütüphanesi</Link>
      <PageHeader
        eyebrow={`${model.bodyType} · ${model.segment} segment`}
        title={model.name}
        intro={model.summary}
        icon="Car"
        accent={model.accent}
        meta={[model.origin, model.bodyType, model.segment]}
      />

      <section className="model-detail-layout" style={{ '--model-accent': model.accent }}>
        <div className="model-detail-art">
          <div className="model-detail-photo">
            <ModelPhoto model={model} sizes="(max-width: 900px) 100vw, 46vw" />
          </div>
          <ModelPhotoCredit model={model} />
          <div className="model-detail-specs">
            <div><span>Marka</span><strong>{model.brand}</strong></div>
            <div><span>Gövde</span><strong>{model.bodyType}</strong></div>
            <div><span>Segment</span><strong>{model.segment}</strong></div>
            <div><span>Menşei</span><strong>{model.origin}</strong></div>
          </div>
        </div>

        <div className="model-detail-copy">
          {model.description && (
            <div className="model-block">
              <span className="section-kicker">Genel bakış</span>
              <h2>Bu araç neyi temsil ediyor?</h2>
              <p>{model.description}</p>
            </div>
          )}

          {model.features && model.features !== model.description && (
            <div className="model-block">
              <span className="section-kicker">Öne çıkan özellikler</span>
              <h2>Teknik ve karakter</h2>
              <p>{model.features}</p>
            </div>
          )}

          {model.why && (
            <div className="model-why">
              <span className="takeaway-icon"><Icon name="Sparkles" size={20} /></span>
              <div>
                <h2>Neden tercih ediliyor?</h2>
                <p>{model.why}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="content-section">
          <div className="section-title-row">
            <div>
              <span className="section-kicker">Benzer modeller</span>
              <h2>Aynı gövde tipinde</h2>
            </div>
            <span className="section-rule" />
          </div>
          <div className="model-grid related-grid">
            {related.map((item) => (
              <Link key={item.id} to={`/modeller/${item.id}`} className="model-card" style={{ '--model-accent': item.accent }}>
                <div className="model-card-art">
                  <ModelPhoto model={item} sizes="(max-width: 720px) 100vw, 33vw" />
                  <span className="model-brand">{item.brand}</span>
                </div>
                <div className="model-card-body">
                  <div className="model-card-tags"><span>{item.bodyType}</span><span>{item.segment}</span></div>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <div className="model-card-foot"><span><Icon name="MapPin" size={14} /> {item.origin}</span><Icon name="ArrowUpRight" size={16} /></div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
