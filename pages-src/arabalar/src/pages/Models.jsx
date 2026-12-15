import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { modelBodyTypes, modelOrigins, modelSegments, models } from '../data/models'
import { Icon } from '../components/Icon'
import { ModelPhoto } from '../components/ModelPhoto'
import { PageHeader } from '../components/PageHeader'

export function Models() {
  const [query, setQuery] = useState('')
  const [bodyType, setBodyType] = useState('Tümü')
  const [segment, setSegment] = useState('Tümü')
  const [origin, setOrigin] = useState('Tümü')

  const filtered = useMemo(() => {
    const normalized = query.toLocaleLowerCase('tr')
    return models.filter((model) => {
      if (bodyType !== 'Tümü' && model.bodyType !== bodyType) return false
      if (segment !== 'Tümü' && model.segment !== segment) return false
      if (origin !== 'Tümü' && model.origin !== origin) return false
      if (normalized && !`${model.name} ${model.summary} ${model.features} ${model.why}`.toLocaleLowerCase('tr').includes(normalized)) return false
      return true
    })
  }, [bodyType, origin, query, segment])

  const clear = () => {
    setQuery('')
    setBodyType('Tümü')
    setSegment('Tümü')
    setOrigin('Tümü')
  }

  return (
    <div>
      <PageHeader
        eyebrow="Kaynak · Model kütüphanesi"
        title="Türkiye’nin bilinen modelleri."
        intro={`Sedan, hatchback, SUV, panelvan ve station wagon sınıflarından ${models.length} model. Menşei, segmenti ve öne çıkan özellikleriyle filtrele; detay kartında neden tercih edildiğini oku.`}
        icon="Library"
        accent="#facc15"
        meta={[`${models.length} model`, 'Gövde tipi', 'Segment ve menşei']}
      />

      <div className="model-filters">
        <label className="inline-search model-search">
          <Icon name="Search" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Model veya özellik ara: Egea, hybrid, 4x4…" />
          {query && <button onClick={() => setQuery('')} aria-label="Aramayı temizle"><Icon name="X" size={15} /></button>}
        </label>
        <div className="select-row">
          <select value={bodyType} onChange={(event) => setBodyType(event.target.value)} aria-label="Gövde tipi">
            {modelBodyTypes.map((item) => <option key={item} value={item}>{item === 'Tümü' ? 'Tüm gövde tipleri' : item}</option>)}
          </select>
          <select value={segment} onChange={(event) => setSegment(event.target.value)} aria-label="Segment">
            {modelSegments.map((item) => <option key={item} value={item}>{item === 'Tümü' ? 'Tüm segmentler' : item}</option>)}
          </select>
          <select value={origin} onChange={(event) => setOrigin(event.target.value)} aria-label="Menşei">
            {modelOrigins.map((item) => <option key={item} value={item}>{item === 'Tümü' ? 'Tüm menşeler' : item}</option>)}
          </select>
        </div>
      </div>

      <div className="results-info">
        <span><strong>{filtered.length}</strong> model bulundu</span>
        {(query || bodyType !== 'Tümü' || segment !== 'Tümü' || origin !== 'Tümü') && (
          <button className="text-button" onClick={clear}><Icon name="RotateCcw" size={14} /> Filtreleri temizle</button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Icon name="SearchX" size={34} />
          <h2>Model bulunamadı.</h2>
          <p>Arama terimini veya filtreleri değiştir.</p>
          <button className="button button-ghost" onClick={clear}>Filtreleri temizle</button>
        </div>
      ) : (
        <div className="model-grid">
          {filtered.map((model) => (
            <Link key={model.id} to={`/modeller/${model.id}`} className="model-card" style={{ '--model-accent': model.accent }}>
              <div className="model-card-art">
                <ModelPhoto model={model} sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                <span className="model-brand">{model.brand}</span>
              </div>
              <div className="model-card-body">
                <div className="model-card-tags">
                  <span>{model.bodyType}</span>
                  <span>{model.segment}</span>
                </div>
                <h3>{model.name}</h3>
                <p>{model.summary}</p>
                <div className="model-card-foot">
                  <span><Icon name="MapPin" size={14} /> {model.origin}</span>
                  <Icon name="ArrowUpRight" size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
