import { useState } from 'react'
import Icon from '../components/Icons'
import Flag from '../components/Flag'
import Modal from '../components/Modal'
import SectionHeader from '../components/SectionHeader'
import { leagueFacts, leagueGroups, leagues } from '../data/leagues'

export default function Leagues() {
  const [group, setGroup] = useState('turkiye')
  const [selected, setSelected] = useState(null)

  const visible = leagues.filter((league) => league.group === group)

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Dünya futbol atlası"
        title="Ligler"
        description="Türkiye’nin futbol piramidinden Avrupa’nın dev liglerine, Güney Amerika’nın tutkulu sahalarından Asya’nın yükselen liglerine uzanan bir yolculuk."
      >
        <span className="header-badge">
          <Icon name="globe" size={16} /> 19 lig · 3 kıta
        </span>
      </SectionHeader>

      <div className="league-facts">
        {leagueFacts.map((fact) => (
          <div key={fact.label} className="league-fact">
            <span>{fact.icon}</span>
            <strong>{fact.value}</strong>
            <small>{fact.label}</small>
          </div>
        ))}
      </div>

      <div className="filter-row" role="tablist" aria-label="Lig bölgeleri">
        {leagueGroups.map((item) => (
          <button
            key={item.id}
            className={`filter-chip ${group === item.id ? 'is-active' : ''}`}
            onClick={() => setGroup(item.id)}
            role="tab"
            aria-selected={group === item.id}
          >
            <Flag code={item.flag} size="sm" /> {item.label}
            <span>{leagues.filter((league) => league.group === item.id).length}</span>
          </button>
        ))}
      </div>

      {group === 'turkiye' && (
        <div className="pyramid">
          <div className="pyramid-head">
            <span className="eyebrow">Türk futbol piramidi</span>
            <p>Ligden Süper Lig’e uzanan yol</p>
          </div>
          <div className="pyramid-bars">
            <div className="pyramid-bar p1">
              <span>Süper Lig</span>
              <small>1. kademe · 18 takım</small>
            </div>
            <div className="pyramid-bar p2">
              <span>TFF 1. Lig</span>
              <small>2. kademe · 20 takım</small>
            </div>
            <div className="pyramid-bar p3">
              <span>TFF 2. Lig</span>
              <small>3. kademe · 38 takım</small>
            </div>
          </div>
        </div>
      )}

      <div className="league-grid">
        {visible.map((league) => (
          <article
            key={league.id}
            className="league-card"
            style={{ '--league-color': league.color }}
          >
            <div className="league-card-top">
              <span className="league-flag"><Flag code={league.flag} size="lg" /></span>
              <span className="league-tier">{league.tier}</span>
            </div>
            <h2>{league.name}</h2>
            <span className="league-country">
              {league.country} · {league.founded}
            </span>
            <p>{league.desc}</p>
            <div className="league-card-meta">
              <span>
                <Icon name="shirt" size={14} /> {league.teams} takım
              </span>
              <span>
                <Icon name="clock" size={14} /> {league.format.split('·')[0].trim()}
              </span>
            </div>
            <button className="league-card-btn" onClick={() => setSelected(league)}>
              Lig detayı
              <Icon name="arrowRight" size={16} />
            </button>
          </article>
        ))}
      </div>

      <div className="info-banner">
        <span className="info-banner-icon">🗓️</span>
        <div>
          <strong>Sezon bilgileri değişebilir</strong>
          <p>
            Takım sayıları, küme düşme sayıları ve formatlar sezondan sezona güncellenir.
            Buradaki bilgiler genel yapıyı anlatmak için derlenmiştir.
          </p>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} label="Lig detayı">
        {selected && (
          <div className="league-modal">
            <div
              className="league-modal-hero"
              style={{
                background: `radial-gradient(circle at 82% 20%, ${selected.color}33, transparent 55%), linear-gradient(135deg, #0d1f15, #08120c)`,
              }}
            >
              <span className="league-modal-flag"><Flag code={selected.flag} size="xl" /></span>
              <span className="eyebrow">
                {selected.country} · {selected.tier}
              </span>
              <h2>{selected.name}</h2>
              <p>{selected.desc}</p>
              <div className="league-modal-stats">
                <div>
                  <strong>{selected.founded}</strong>
                  <span>Kuruluş</span>
                </div>
                <div>
                  <strong>{selected.teams}</strong>
                  <span>Takım</span>
                </div>
                <div>
                  <strong>{selected.format.split('·')[0].trim()}</strong>
                  <span>Format</span>
                </div>
              </div>
            </div>

            <div className="league-modal-body">
              <div className="fun-fact-box">
                <span>💡</span>
                <div>
                  <strong>Biliyor muydun?</strong>
                  <p>{selected.funFact}</p>
                </div>
              </div>

              <h3>Öne çıkan kulüpler</h3>
              <div className="tag-row">
                {selected.clubs.map((club) => (
                  <span key={club} className="tag tag-light">
                    {club}
                  </span>
                ))}
              </div>

              {selected.recent.length > 0 && (
                <>
                  <h3>Son şampiyonlar</h3>
                  <div className="honours-table">
                    {selected.recent.map(([season, champion]) => (
                      <div key={season} className="honour-row">
                        <span>{season}</span>
                        <strong>{champion}</strong>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
