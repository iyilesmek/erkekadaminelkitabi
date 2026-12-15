import { useState } from 'react'
import { Link } from 'react-router-dom'
import { bodyTypes } from '../data/bodyTypes'
import { models } from '../data/models'
import { VehiclePhoto, VehiclePhotoCredit } from '../components/ModelPhoto'
import { Icon } from '../components/Icon'
import { ModuleFooter, PageHeader } from '../components/PageHeader'

export function BodyTypes() {
  const [selectedId, setSelectedId] = useState('sedan')
  const selected = bodyTypes.find((item) => item.id === selectedId) || bodyTypes[0]
  const selectedModel = models.find((model) => model.id === selected.photoModelId)

  return (
    <div>
      <PageHeader
        eyebrow="Tasarım · Kasa tipleri"
        title="Her gövde tipi farklı bir ihtiyaç."
        intro="Bagajın nasıl açıldığından tavan çizgisine kadar gövde tipi, aracın karakterini belirler. Bir tipe tıkla; avantajlarını, dezavantajlarını ve kimin için uygun olduğunu gör."
        icon="CarFront"
        accent="#a78bfa"
        meta={[`${bodyTypes.length} gövde tipi`, 'Görsel karşılaştırma', 'Örnek modeller']}
      />

      <div className="body-type-grid">
        {bodyTypes.map((body) => (
          <button
            key={body.id}
            className={`body-type-card ${body.id === selected.id ? 'is-active' : ''}`}
            onClick={() => setSelectedId(body.id)}
            style={{ '--body-accent': body.accent }}
          >
            <span className="body-type-photo">
              <VehiclePhoto
                imageId={body.photoModelId}
                alt=""
                silhouette={body.silhouette}
                accent={body.accent}
                sizes="(max-width: 640px) 45vw, (max-width: 1040px) 30vw, 18vw"
              />
            </span>
            <span className="body-type-text">
              <span className="body-type-name">{body.name}</span>
              <small>{body.tagline}</small>
            </span>
          </button>
        ))}
      </div>

      <section className="body-detail" style={{ '--detail-accent': selected.accent }}>
        <div className="body-detail-visual">
          <span className="eyebrow">{selected.tagline}</span>
          <figure className="body-detail-photo">
            <VehiclePhoto
              imageId={selected.photoModelId}
              alt={`${selected.name} gövde tipi — ${selectedModel?.name ?? ''}`}
              silhouette={selected.silhouette}
              accent={selected.accent}
              sizes="(max-width: 860px) 100vw, 40vw"
            />
            {selectedModel && (
              <figcaption>
                <Link to={`/modeller/${selectedModel.id}`}>
                  Örnek model · {selectedModel.name}
                </Link>
              </figcaption>
            )}
          </figure>
          <VehiclePhotoCredit imageId={selected.photoModelId} />
          <div className="body-specs">
            <div>
              <span>Koltuk</span>
              <strong>{selected.seats}</strong>
            </div>
            <div>
              <span>Bagaj</span>
              <strong>{selected.boot}</strong>
            </div>
            <div>
              <span>Uzunluk</span>
              <strong>{selected.length}</strong>
            </div>
          </div>
        </div>

        <div className="body-detail-copy">
          <span className="section-kicker">Kasa tipi</span>
          <h2>{selected.name}</h2>
          <p className="body-summary">{selected.summary}</p>
          <p>{selected.description}</p>

          <div className="body-pros-cons">
            <div className="pros">
              <h3><Icon name="CircleCheck" size={17} /> Avantajlar</h3>
              <ul>
                {selected.pros.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="cons">
              <h3><Icon name="CircleX" size={17} /> Dezavantajlar</h3>
              <ul>
                {selected.cons.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>

          <div className="body-meta-grid">
            <div>
              <span><Icon name="UserRound" size={15} /> Kimler için?</span>
              <strong>{selected.bestFor}</strong>
            </div>
            <div>
              <span><Icon name="DoorOpen" size={15} /> Bagaj açılışı</span>
              <strong>{selected.openStyle}</strong>
            </div>
          </div>

          <div className="example-chips">
            <span>Örnekler</span>
            {selected.examples.map((example) => (
              <span className="example-chip" key={example}>{example}</span>
            ))}
          </div>
        </div>
      </section>

      <ModuleFooter slug="kasa-tipleri" />
    </div>
  )
}
