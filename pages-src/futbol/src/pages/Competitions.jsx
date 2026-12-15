import { useState } from 'react'
import Icon from '../components/Icons'
import Flag from '../components/Flag'
import Modal from '../components/Modal'
import SectionHeader from '../components/SectionHeader'
import { competitions, worldCupStats } from '../data/competitions'

export default function Competitions() {
  const [selected, setSelected] = useState(null)
  const worldCup = competitions.find((item) => item.id === 'world-cup')
  const others = competitions.filter((item) => item.id !== 'world-cup')

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Kupaların dünyası"
        title="Turnuvalar"
        description="Dünya Kupası’ndan Şampiyonlar Ligi’ne, EURO’dan Copa América’ya kadar futbolun en büyük sahneleri. Formatları, tarihleri ve şampiyonları keşfet."
      >
        <span className="header-badge">
          <Icon name="trophy" size={16} /> 11 turnuva
        </span>
      </SectionHeader>

      {worldCup && (
        <article className="worldcup-feature">
          <div className="worldcup-copy">
            <span className="eyebrow">Futbolun zirvesi</span>
            <h2>{worldCup.name}</h2>
            <p>{worldCup.desc}</p>
            <div className="worldcup-meta">
              <span>
                <strong>{worldCup.founded}</strong> kuruluş
              </span>
              <span>
                <strong>48</strong> takım (2026)
              </span>
              <span>
                <strong>4</strong> yılda bir
              </span>
            </div>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => setSelected(worldCup)}>
                Şampiyonları gör
                <Icon name="trophy" size={18} />
              </button>
              <span className="worldcup-next">Sıradaki: 2026 · ABD / Kanada / Meksika</span>
            </div>
          </div>
          <div className="worldcup-visual">
            <span className="worldcup-glow" />
            <span className="worldcup-trophy">🏆</span>
            <div className="worldcup-chips">
              <span><Flag code="br" size="sm" /> 5</span>
              <span><Flag code="de" size="sm" /> 4</span>
              <span><Flag code="it" size="sm" /> 4</span>
              <span><Flag code="ar" size="sm" /> 3</span>
            </div>
            <span className="worldcup-visual-caption">En çok kazanan ülkeler</span>
          </div>
        </article>
      )}

      <section className="cups-section">
        <div className="block-head">
          <div>
            <span className="eyebrow">Kulüp & millî takım</span>
            <h2>Büyük turnuvalar</h2>
          </div>
          <p>Her kupa farklı bir rekabeti, her format farklı bir hikâyeyi anlatır.</p>
        </div>

        <div className="cup-grid">
          {others.map((cup) => (
            <article
              key={cup.id}
              className="cup-card"
              style={{ '--cup-color': cup.color }}
            >
              <div className="cup-card-top">
                <span className="cup-icon">{cup.icon}</span>
                <span className="cup-org">{cup.org}</span>
              </div>
              <h3>{cup.name}</h3>
              <span className="cup-region">
                {cup.region} · {cup.founded}
              </span>
              <p>{cup.desc}</p>
              <div className="cup-card-foot">
                <span>{cup.teams}</span>
                <button onClick={() => setSelected(cup)}>
                  Detay <Icon name="arrowRight" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wc-stats-section">
        <div className="block-head">
          <div>
            <span className="eyebrow">Şampiyonlar tablosu</span>
            <h2>Dünya Kupası’nın kralları</h2>
          </div>
          <p>22 turnuva, 8 farklı şampiyon. Brezilya hâlâ zirvede.</p>
        </div>
        <div className="wc-stats-grid">
          {worldCupStats.map((country) => (
            <div key={country.name} className="wc-stat">
              <span className="wc-stat-flag"><Flag code={country.flag} size="lg" /></span>
              <div className="wc-stat-copy">
                <strong>{country.name}</strong>
                <small>{country.years}</small>
              </div>
              <span className="wc-stat-titles">{country.titles}×</span>
            </div>
          ))}
        </div>
      </section>

      <Modal open={!!selected} onClose={() => setSelected(null)} label="Turnuva detayı">
        {selected && (
          <div className="cup-modal">
            <div
              className="cup-modal-hero"
              style={{
                background: `radial-gradient(circle at 80% 10%, ${selected.color}33, transparent 55%), linear-gradient(135deg, #0d1f15, #08120c)`,
              }}
            >
              <span className="cup-modal-icon">{selected.icon}</span>
              <span className="eyebrow">
                {selected.org} · {selected.region}
              </span>
              <h2>{selected.name}</h2>
              <p>{selected.desc}</p>
              <div className="cup-modal-stats">
                <div>
                  <strong>{selected.founded}</strong>
                  <span>Kuruluş</span>
                </div>
                <div>
                  <strong>{selected.teams}</strong>
                  <span>Katılım</span>
                </div>
                <div>
                  <strong>{selected.format}</strong>
                  <span>Format</span>
                </div>
              </div>
            </div>

            <div className="cup-modal-body">
              <div className="fun-fact-box">
                <span>💡</span>
                <div>
                  <strong>Biliyor muydun?</strong>
                  <p>{selected.funFact}</p>
                </div>
              </div>

              <h3>{selected.honoursTitle}</h3>
              <div className="honours-grid">
                {selected.honours.map(([year, winner], index) => (
                  <div
                    key={`${year}-${winner}`}
                    className={`honour-tile ${index === 0 ? 'is-latest' : ''}`}
                  >
                    <span>{year}</span>
                    <strong>{winner}</strong>
                    {index === 0 && <small>Son şampiyon</small>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
