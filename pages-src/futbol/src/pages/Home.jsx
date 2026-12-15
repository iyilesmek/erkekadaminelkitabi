import { useState } from 'react'
import Pitch from '../components/Pitch'
import Icon from '../components/Icons'
import Flag from '../components/Flag'
import { dailyFacts, footballPillars } from '../data/quiz'
import { formations } from '../data/formations'
import { leagues } from '../data/leagues'
import { legends } from '../data/legends'

const featuredLeagues = ['super-lig', 'premier-league', 'la-liga', 'serie-a', 'bundesliga', 'brasileirao', 'saudi-pro-league', 'mls']
const spotlightIds = ['messi', 'maradona', 'hakan-sukur']

const heroPlayers = formations[0].positions.map((player, index) => ({
  ...player,
  id: `hero-${index}`,
  color: index === 9 ? '#fbbf24' : '#a3e635',
}))

const heroFilters = ['4-3-3', '4-2-3-1', '3-5-2']
const heroColors = {
  '4-3-3': '#a3e635',
  '4-2-3-1': '#38bdf8',
  '3-5-2': '#fbbf24',
}

export default function Home({ onNavigate }) {
  const [factIndex, setFactIndex] = useState(() => new Date().getDate() % dailyFacts.length)
  const [heroFormation, setHeroFormation] = useState('4-3-3')

  const nextFact = () => setFactIndex((index) => (index + 1) % dailyFacts.length)
  const featured = featuredLeagues
    .map((id) => leagues.find((league) => league.id === id))
    .filter(Boolean)
  const spotlight = spotlightIds
    .map((id) => legends.find((legend) => legend.id === id))
    .filter(Boolean)

  const heroLayout =
    formations.find((formation) => formation.id === heroFormation)?.positions ??
    formations[0].positions
  const displayPlayers = heroLayout.map((player, index) => ({
    ...player,
    id: `hero-${heroFormation}-${index}`,
    color: player.label === 'GK' ? '#fbbf24' : heroColors[heroFormation],
  }))

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="pulse-dot" />
            Futbol hakkında her şey
          </span>
          <h1>
            Topun peşinde,
            <br />
            <span className="gradient-text">futbolun içinde.</span>
          </h1>
          <p className="hero-lead">
            Kurallardan taktiklere, Süper Lig’den dünya liglerine, efsanelerden futbol
            tarihine… Oyunu anlamak için ihtiyacın olan her şey tek bir yerde.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onNavigate('rules')}>
              Keşfetmeye başla
              <Icon name="arrowRight" size={18} />
            </button>
            <button className="btn btn-ghost" onClick={() => onNavigate('quiz')}>
              <Icon name="quiz" size={18} />
              Bilgini test et
            </button>
          </div>
          <div className="hero-meta">
            <div>
              <strong>1863</strong>
              <span>Modern kurallar</span>
            </div>
            <div>
              <strong>211</strong>
              <span>FIFA üyesi ülke</span>
            </div>
            <div>
              <strong>4 yılda bir</strong>
              <span>Dünya Kupası</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="hero-card">
            <div className="hero-card-head">
              <span>
                <i className="status-dot" />
                Saha haritası
              </span>
              <span className="chip chip-lime">{heroFormation}</span>
            </div>
            <Pitch players={displayPlayers} variant="mini" />
            <div className="hero-formation-tabs" role="tablist" aria-label="Diziliş önizlemesi">
              {heroFilters.map((id) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={heroFormation === id}
                  className={heroFormation === id ? 'is-active' : ''}
                  onClick={() => setHeroFormation(id)}
                >
                  {id}
                </button>
              ))}
            </div>
            <div className="hero-card-foot">
              <span>Hücum · baskı · genişlik</span>
              <span>11 rol</span>
            </div>
          </div>
          <span className="floating-tag floating-tag-a">⚽ 90 dakika</span>
          <span className="floating-tag floating-tag-b">📺 VAR</span>
          <span className="floating-tag floating-tag-c">🚩 Ofsayt</span>
        </div>
      </section>

      <section className="stat-strip">
        {[
          { value: '11', label: 'sahadaki oyuncu', icon: '👥' },
          { value: '90', label: 'dakika normal süre', icon: '⏱️' },
          { value: '17', label: 'IFAB kural maddesi', icon: '📘' },
          { value: '5', label: 'oyuncu değişikliği', icon: '🔄' },
        ].map((stat) => (
          <div className="stat-cell" key={stat.label}>
            <span className="stat-icon">{stat.icon}</span>
            <div>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="section-block">
        <div className="block-head">
          <div>
            <span className="eyebrow">Yol haritası</span>
            <h2>Futbolu altı adımda öğren</h2>
          </div>
          <p>
            İster yeni başlıyor ol, ister bildiğini derinleştirmek iste; her bölüm oyunun
            farklı bir katmanını açıyor.
          </p>
        </div>
        <div className="pillar-grid">
          {footballPillars.map((pillar, index) => (
            <button
              key={pillar.section}
              className="pillar-card"
              onClick={() => onNavigate(pillar.section)}
              style={{ '--accent': pillar.accent }}
            >
              <span className="pillar-index">0{index + 1}</span>
              <span className="pillar-icon">{pillar.icon}</span>
              <strong>{pillar.title}</strong>
              <p>{pillar.text}</p>
              <span className="pillar-link">
                İncele <Icon name="arrowRight" size={15} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-split">
        <div className="fact-card">
          <span className="eyebrow">Biliyor muydun?</span>
          <span className="fact-mark" aria-hidden="true">“</span>
          <p>{dailyFacts[factIndex]}</p>
          <div className="fact-actions">
            <button className="btn btn-dark" onClick={nextFact}>
              <Icon name="spark" size={17} />
              Başka bir bilgi
            </button>
            <span className="fact-count">
              {factIndex + 1} / {dailyFacts.length}
            </span>
          </div>
        </div>

        <div className="quiz-cta">
          <span className="quiz-cta-ball" aria-hidden="true">⚽</span>
          <span className="eyebrow">Kendini sına</span>
          <h3>Futbol bilgini test etmeye hazır mısın?</h3>
          <p>
            14 soruluk quiz ile kurallardan tarihe, liglerden efsanelere bilgi birikimini
            ölç.
          </p>
          <button className="btn btn-light" onClick={() => onNavigate('quiz')}>
            Quiz’e başla
            <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </section>

      <section className="section-block">
        <div className="block-head">
          <div>
            <span className="eyebrow">Dünya futbolu</span>
            <h2>Türkiye’den dünyaya ligler</h2>
          </div>
          <button className="text-link" onClick={() => onNavigate('leagues')}>
            Tüm ligler <Icon name="arrowRight" size={16} />
          </button>
        </div>
        <div className="league-strip">
          {featured.map((league) => (
            <button
              key={league.id}
              className="league-mini"
              onClick={() => onNavigate('leagues')}
              style={{ '--league-color': league.color }}
            >
              <span className="league-mini-flag"><Flag code={league.flag} size="lg" /></span>
              <span className="league-mini-copy">
                <strong>{league.name}</strong>
                <small>{league.country} · {league.teams} takım</small>
              </span>
              <Icon name="arrowRight" size={16} />
            </button>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="block-head">
          <div>
            <span className="eyebrow">Zamanın ötesinde</span>
            <h2>Futbolun efsaneleri</h2>
          </div>
          <button className="text-link" onClick={() => onNavigate('legends')}>
            Tüm efsaneler <Icon name="arrowRight" size={16} />
          </button>
        </div>
        <div className="spotlight-grid">
          {spotlight.map((legend) => (
            <button
              key={legend.id}
              className="legend-spot"
              onClick={() => onNavigate('legends')}
            >
              <span className="legend-spot-flag"><Flag code={legend.flag} size="lg" /></span>
              <span className="legend-spot-era">{legend.era}</span>
              <strong>{legend.name}</strong>
              <span className="legend-spot-nick">{legend.nickname}</span>
              <span className="legend-spot-achievement">{legend.achievement}</span>
              <span className="legend-spot-link">
                Hikâyesini oku <Icon name="arrowRight" size={15} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="closing-banner">
        <div>
          <span className="eyebrow">Oyun hiç bitmez</span>
          <h2>Futbolu anlamak, onu daha çok sevmektir.</h2>
          <p>
            Sözlükte 60’tan fazla terim, 19 lig, 11 turnuva ve onlarca efsane seni bekliyor.
          </p>
        </div>
        <div className="closing-actions">
          <button className="btn btn-primary" onClick={() => onNavigate('glossary')}>
            Futbol sözlüğü
            <Icon name="book" size={18} />
          </button>
          <button className="btn btn-ghost" onClick={() => onNavigate('history')}>
            Tarihe yolculuk
            <Icon name="clock" size={18} />
          </button>
        </div>
      </section>
    </div>
  )
}
