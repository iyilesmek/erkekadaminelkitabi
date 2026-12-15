import { useMemo, useState } from 'react'
import { warningCategories, warningColorInfo, warningLights } from '../data/warningLights'
import { lessonHeroes } from '../data/lessonImages'
import { Icon } from '../components/Icon'
import { ModuleFooter, PageHeader } from '../components/PageHeader'

const colorOrder = ['red', 'amber', 'green', 'blue']

export function WarningLights() {
  const [query, setQuery] = useState('')
  const [color, setColor] = useState('all')
  const [category, setCategory] = useState('Tümü')
  const [selectedId, setSelectedId] = useState('yag-basinci')

  const selected = warningLights.find((light) => light.id === selectedId) || warningLights[0]

  const filtered = useMemo(() => {
    const normalized = query.toLocaleLowerCase('tr')
    return warningLights.filter((light) => {
      if (color !== 'all' && light.color !== color) return false
      if (category !== 'Tümü' && light.category !== category) return false
      if (normalized && !`${light.name} ${light.meaning} ${light.action}`.toLocaleLowerCase('tr').includes(normalized)) return false
      return true
    })
  }, [color, category, query])

  return (
    <div>
      <PageHeader
        eyebrow="Sürüş · Gösterge paneli"
        title="Arabanın sana söylediğini anla."
        intro="Gösterge panelindeki her ışık bir mesaj taşır. Renkler evrenseldir: kırmızı hemen dur, sarı kontrol et, yeşil sistem aktif. Bir ışığa tıkla; anlamını ve yapman gerekeni gör."
        icon="Gauge"
        accent="#ef4444"
        photo={lessonHeroes['gosterge-paneli']}
        photoAlt="Otomobil gösterge paneli ve kadranlar"
        meta={[`${warningLights.length} uyarı ışığı`, 'Renk kodları', 'Ne yapmalı?']}
      />

      <div className="warning-color-grid">
        {colorOrder.map((key) => {
          const info = warningColorInfo[key]
          return (
            <button
              key={key}
              className={`warning-color-card is-${key} ${color === key ? 'is-active' : ''}`}
              onClick={() => setColor((current) => (current === key ? 'all' : key))}
            >
              <span className="color-dot" />
              <div>
                <strong>{info.label}</strong>
                <span>{info.title}</span>
                <p>{info.description}</p>
              </div>
            </button>
          )
        })}
      </div>

      <div className="filter-bar warning-filter">
        <label className="inline-search">
          <Icon name="Search" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Uyarı ışığı ara: yağ, ABS, lastik…" />
          {query && <button onClick={() => setQuery('')} aria-label="Aramayı temizle"><Icon name="X" size={15} /></button>}
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Kategori">
          {warningCategories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>

      <div className="warning-layout">
        <div>
          {filtered.length === 0 ? (
            <div className="empty-state compact">
              <Icon name="SearchX" size={30} />
              <h2>Eşleşen ışık yok.</h2>
              <p>Aramayı veya filtreleri değiştir.</p>
            </div>
          ) : (
            <div className="warning-grid">
              {filtered.map((light) => (
                <button
                  key={light.id}
                  className={`warning-card is-${light.color} ${light.id === selected.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(light.id)}
                >
                  <span className="warning-icon"><Icon name={light.icon} size={26} /></span>
                  <span className="warning-card-text">
                    <strong>{light.name}</strong>
                    <small>{light.category}</small>
                  </span>
                  <span className={`urgency is-${light.color}`}>{light.urgency}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className={`warning-detail is-${selected.color}`}>
          <div className="warning-detail-head">
            <span className="warning-detail-icon"><Icon name={selected.icon} size={40} /></span>
            <div>
              <span className={`urgency is-${selected.color}`}>{warningColorInfo[selected.color].label}</span>
              <h2>{selected.name}</h2>
              <span className="warning-category">{selected.category} sistemi</span>
            </div>
          </div>

          <div className="warning-block">
            <span>Ne anlama geliyor?</span>
            <p>{selected.meaning}</p>
          </div>
          <div className="warning-block action">
            <span>Ne yapmalısın?</span>
            <p>{selected.action}</p>
          </div>

          <div className="warning-urgency">
            <Icon name={selected.color === 'red' ? 'CircleAlert' : 'TriangleAlert'} size={18} />
            <div>
              <strong>{selected.urgency}</strong>
              <span>{warningColorInfo[selected.color].description}</span>
            </div>
          </div>
        </aside>
      </div>

      <ModuleFooter slug="gosterge-paneli" />
    </div>
  )
}
