import { useMemo, useState } from 'react'
import Pitch from '../components/Pitch'
import Icon from '../components/Icons'
import SectionHeader from '../components/SectionHeader'
import { formations } from '../data/formations'
import { glossary } from '../data/glossary'

const philosophies = [
  {
    id: 'tiki-taka',
    title: 'Tiki-taka',
    origin: 'Barcelona · İspanya',
    icon: '🔄',
    text: 'Kısa paslar, sürekli hareket ve topa sahiplik. Rakibi boş alan bırakmaya zorlayan sabırlı bir oyun.',
    tags: ['Topa sahiplik', 'Pas üçgenleri', 'Pozisyon değişimi'],
    color: '#38bdf8',
  },
  {
    id: 'gegenpressing',
    title: 'Gegenpressing',
    origin: 'Dortmund · Liverpool',
    icon: '⚡',
    text: 'Top kaybının hemen ardından rakibe baskı. Topu hücum bölgesinde geri kazanıp en kısa sürede bitirmeyi hedefler.',
    tags: ['Yüksek baskı', 'Hızlı geçiş', 'Kondisyon'],
    color: '#a3e635',
  },
  {
    id: 'catenaccio',
    title: 'Catenaccio',
    origin: 'Inter · İtalya',
    icon: '🛡️',
    text: 'Sıkı savunma bloğu, libero ve hızlı kontra atak. İtalyan savunma sanatının en bilinen yorumu.',
    tags: ['Derin blok', 'Adam adama', 'Kontra'],
    color: '#fbbf24',
  },
  {
    id: 'total-football',
    title: 'Total Football',
    origin: 'Ajax · Hollanda',
    icon: '🌀',
    text: 'Her oyuncunun her rolü oynayabildiği akışkan sistem. Pozisyonlar değil, alanlar ve hareket belirleyicidir.',
    tags: ['Pozisyon değişimi', 'Alan kontrolü', 'Esneklik'],
    color: '#e879f9',
  },
]

const conceptTerms = ['Yarım alan', 'Sahte dokuz', 'Inverted full-back', 'Sweeper keeper']

export default function Tactics() {
  const [formationId, setFormationId] = useState('4-3-3')
  const formation = formations.find((item) => item.id === formationId)

  const pitchPlayers = formation.positions.map((player) => ({
    ...player,
    id: `${formationId}-${player.label}-${player.x}-${player.y}`,
    color: player.label === 'GK' ? '#fbbf24' : '#a3e635',
  }))

  const concepts = useMemo(
    () => conceptTerms.map((term) => glossary.find((entry) => entry.term === term)).filter(Boolean),
    [],
  )

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Saha içi akıl"
        title="Taktikler ve dizilişler"
        description="Dizilişler sadece kâğıt üzerindeki sayılar değildir. Her formasyonun güçlü yanlarını, risklerini ve onu temsil eden takımları interaktif saha üzerinde keşfet."
      >
        <span className="header-badge">
          <Icon name="tactics" size={16} /> 6 formasyon
        </span>
      </SectionHeader>

      <div className="formation-row" role="tablist" aria-label="Diziliş seç">
        {formations.map((item) => (
          <button
            key={item.id}
            className={`formation-chip ${formationId === item.id ? 'is-active' : ''}`}
            onClick={() => setFormationId(item.id)}
            role="tab"
            aria-selected={formationId === item.id}
          >
            <strong>{item.name}</strong>
            <span>{item.tag}</span>
          </button>
        ))}
      </div>

      <div className="tactics-layout">
        <div className="pitch-panel">
          <div className="pitch-panel-head">
            <div>
              <strong>{formation.name}</strong>
              <span>{formation.tag}</span>
            </div>
            <span className="chip chip-lime">Hücum ↑</span>
          </div>
          <Pitch players={pitchPlayers} variant="tactics" caption={`${formation.name} · diziliş şeması`} />
        </div>

        <aside className="tactic-info">
          <span className="eyebrow">{formation.tag}</span>
          <h2>{formation.name}</h2>
          <p className="tactic-desc">{formation.desc}</p>

          <div className="tactic-columns">
            <div className="tactic-list">
              <h3>
                <span className="plus">+</span> Güçlü yönler
              </h3>
              <ul>
                {formation.strengths.map((strength) => (
                  <li key={strength}>{strength}</li>
                ))}
              </ul>
            </div>
            <div className="tactic-list is-risk">
              <h3>
                <span className="minus">−</span> Riskler
              </h3>
              <ul>
                {formation.weaknesses.map((weakness) => (
                  <li key={weakness}>{weakness}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="tactic-teams">
            <h3>Bu dizilişle öne çıkan takımlar</h3>
            <div className="tag-row">
              {formation.teams.map((team) => (
                <span key={team} className="tag tag-light">
                  {team}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <section className="tactics-section">
        <div className="block-head">
          <div>
            <span className="eyebrow">Oyun felsefeleri</span>
            <h2>Dört büyük taktik okul</h2>
          </div>
          <p>
            Dizilişler taktiğin iskeletidir; felsefeler ise oyunun ruhunu belirler.
          </p>
        </div>
        <div className="philosophy-grid">
          {philosophies.map((item) => (
            <article
              key={item.id}
              className="philosophy-card"
              style={{ '--philosophy-color': item.color }}
            >
              <span className="philosophy-icon">{item.icon}</span>
              <span className="philosophy-origin">{item.origin}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="tag-row">
                {item.tags.map((tag) => (
                  <span key={tag} className="tag tag-small">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tactics-section">
        <div className="block-head">
          <div>
            <span className="eyebrow">Modern sözlük</span>
            <h2>Oyunu değiştiren kavramlar</h2>
          </div>
        </div>
        <div className="concept-grid">
          {concepts.map((concept) => (
            <article key={concept.term} className="concept-card">
              <span className="concept-dot" />
              <h3>{concept.term}</h3>
              <p>{concept.short}</p>
              <span className="concept-more">{concept.detail}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
