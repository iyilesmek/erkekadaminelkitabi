import { useState } from 'react'
import Icon from '../components/Icons'
import Flag from '../components/Flag'
import Modal from '../components/Modal'
import SectionHeader from '../components/SectionHeader'
import { legendFilters, legends } from '../data/legends'

const groupStyles = {
  Hücum: { color: '#fb7185', icon: '⚽' },
  'Orta Saha': { color: '#a3e635', icon: '🎯' },
  Defans: { color: '#38bdf8', icon: '🛡️' },
  Kaleci: { color: '#fbbf24', icon: '🧤' },
}

function LegendCard({ legend, onOpen }) {
  const style = groupStyles[legend.group] || groupStyles.Hücum
  return (
    <button
      className="legend-card"
      onClick={() => onOpen(legend)}
      style={{ '--legend-color': style.color }}
    >
      <span className="legend-watermark">{style.icon}</span>
      <div className="legend-card-top">
        <span className="legend-flag"><Flag code={legend.flag} size="lg" /></span>
        <span className="legend-group">{legend.group}</span>
      </div>
      <span className="legend-era">{legend.era}</span>
      <h3>{legend.name}</h3>
      <span className="legend-nick">{legend.nickname}</span>
      <span className="legend-position">{legend.position}</span>
      <span className="legend-achievement">{legend.achievement}</span>
      <span className="legend-open">
        Hikâyesi <Icon name="arrowRight" size={15} />
      </span>
    </button>
  )
}

export default function Legends() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = legends.filter((legend) => {
    if (filter === 'all') return true
    if (filter === 'turkiye') return legend.region === 'turkiye'
    return legend.group === filter
  })

  const worldLegends = filtered.filter((legend) => legend.region === 'world')
  const turkishLegends = filtered.filter((legend) => legend.region === 'turkiye')

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Sahanın ölümsüzleri"
        title="Efsaneler"
        description="Futbol tarihine yön veren oyuncular: bir oyunu yeniden tanımlayanlar, bir ülkeyi sırtlayanlar ve bir neslin hafızasına kazınanlar."
      >
        <span className="header-badge">
          <Icon name="crown" size={16} /> {legends.length} efsane
        </span>
      </SectionHeader>

      <div className="filter-row" role="tablist" aria-label="Efsane filtreleri">
        {legendFilters.map((item) => {
          let count = legends.length
          if (item.id === 'turkiye') count = legends.filter((legend) => legend.region === 'turkiye').length
          else if (item.id !== 'all') count = legends.filter((legend) => legend.group === item.id).length
          return (
            <button
              key={item.id}
              className={`filter-chip ${filter === item.id ? 'is-active' : ''}`}
              onClick={() => setFilter(item.id)}
              role="tab"
              aria-selected={filter === item.id}
            >
              {item.label} <span>{count}</span>
            </button>
          )
        })}
      </div>

      {filter === 'all' ? (
        <>
          <section className="legend-section">
            <div className="legend-section-head">
              <h2>Dünya efsaneleri</h2>
              <span>{worldLegends.length} isim</span>
            </div>
            <div className="legend-grid">
              {worldLegends.map((legend) => (
                <LegendCard key={legend.id} legend={legend} onOpen={setSelected} />
              ))}
            </div>
          </section>

          <section className="legend-section">
            <div className="legend-section-head">
              <h2><Flag code="tr" size="sm" /> Türkiye’nin efsaneleri</h2>
              <span>{turkishLegends.length} isim</span>
            </div>
            <div className="legend-grid">
              {turkishLegends.map((legend) => (
                <LegendCard key={legend.id} legend={legend} onOpen={setSelected} />
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="legend-section">
          <div className="legend-section-head">
            <h2>{filter === 'turkiye' ? <><Flag code="tr" size="sm" /> Türkiye’nin efsaneleri</> : `${filter} efsaneleri`}</h2>
            <span>{filtered.length} isim</span>
          </div>
          <div className="legend-grid">
            {filtered.map((legend) => (
              <LegendCard key={legend.id} legend={legend} onOpen={setSelected} />
            ))}
          </div>
        </section>
      )}

      <p className="legends-note">
        Efsane kartlarındaki sözler, oyuncuların futbol anlayışını yansıtan ve kuşaktan
        kuşağa aktarılan ifadelerden derlenmiştir.
      </p>

      <Modal open={!!selected} onClose={() => setSelected(null)} label="Efsane detayı">
        {selected && (
          <div className="legend-modal">
            <div
              className="legend-modal-hero"
              style={{
                background: `radial-gradient(circle at 85% 15%, ${groupStyles[selected.group]?.color || '#a3e635'}33, transparent 55%), linear-gradient(135deg, #102116, #08120c)`,
              }}
            >
              <span className="legend-modal-flag"><Flag code={selected.flag} size="xl" /></span>
              <span className="eyebrow">
                {selected.country} · {selected.era}
              </span>
              <h2>{selected.name}</h2>
              <p className="legend-modal-fullname">{selected.fullName}</p>
              <div className="legend-modal-chips">
                <span className="tag">{selected.position}</span>
                <span className="tag tag-light">{selected.nickname}</span>
              </div>
            </div>

            <div className="legend-modal-body">
              <p className="legend-bio">{selected.bio}</p>

              <div className="legend-achievement-box">
                <span>🏆</span>
                <div>
                  <strong>Kariyerin özeti</strong>
                  <p>{selected.achievement}</p>
                </div>
              </div>

              <div className="legend-meta-grid">
                <div>
                  <span>Kulüpler</span>
                  <strong>{selected.clubs}</strong>
                </div>
                <div>
                  <span>Pozisyon</span>
                  <strong>{selected.position}</strong>
                </div>
              </div>

              <blockquote className="legend-quote">
                <span>“</span>
                {selected.quote}
              </blockquote>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
