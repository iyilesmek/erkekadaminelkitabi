import { useState } from 'react'
import Pitch from '../components/Pitch'
import Icon from '../components/Icons'
import SectionHeader from '../components/SectionHeader'
import { positions } from '../data/positions'

const groupColors = {
  Kaleci: '#fbbf24',
  Defans: '#38bdf8',
  'Orta Saha': '#a3e635',
  Hücum: '#fb7185',
}

export default function Positions() {
  const [selectedId, setSelectedId] = useState('st')
  const index = positions.findIndex((position) => position.id === selectedId)
  const selected = positions[index]

  const step = (direction) => {
    const next = (index + direction + positions.length) % positions.length
    setSelectedId(positions[next].id)
  }

  const pitchPlayers = positions.map((position) => ({
    ...position,
    label: position.code,
    color: groupColors[position.group],
  }))

  return (
    <div className="page">
      <SectionHeader
        eyebrow="Sahadaki roller"
        title="Pozisyonlar"
        description="Her pozisyonun görevleri, gerektirdiği özellikler ve modern futboldaki evrimi. Saha üzerindeki bir role dokunarak detayları incele."
      >
        <span className="header-badge">
          <Icon name="shirt" size={16} /> 11 rol · 4 grup
        </span>
      </SectionHeader>

      <div className="position-layout">
        <div className="position-pitch-wrap">
          <div className="pitch-panel-head">
            <div>
              <strong>Rol haritası</strong>
              <span>Hücum yönü ↑</span>
            </div>
            <span className="chip chip-lime">İnteraktif</span>
          </div>
          <Pitch
            players={pitchPlayers}
            selectedId={selectedId}
            onSelect={setSelectedId}
            variant="positions"
          />
          <div className="pitch-legend">
            {Object.entries(groupColors).map(([group, color]) => (
              <span key={group}>
                <i style={{ background: color }} />
                {group}
              </span>
            ))}
          </div>
        </div>

        <aside className="position-detail" style={{ '--role-color': groupColors[selected.group] }}>
          <div className="position-detail-top">
            <span className="position-code">{selected.code}</span>
            <span className="position-group" style={{ color: groupColors[selected.group] }}>
              {selected.group}
            </span>
            <span className="position-counter">
              {String(index + 1).padStart(2, '0')} / {positions.length}
            </span>
          </div>

          <h2>{selected.name}</h2>
          <p className="position-summary">{selected.summary}</p>

          <div className="detail-block">
            <h3>
              <Icon name="target" size={16} /> Görevler
            </h3>
            <ul className="detail-list">
              {selected.duties.map((duty) => (
                <li key={duty}>
                  <span className="point-mark">
                    <Icon name="check" size={12} />
                  </span>
                  {duty}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-block">
            <h3>
              <Icon name="spark" size={16} /> Aranan özellikler
            </h3>
            <div className="tag-row">
              {selected.traits.map((trait) => (
                <span key={trait} className="tag">
                  {trait}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-block">
            <h3>
              <Icon name="crown" size={16} /> Bu rolden isimler
            </h3>
            <div className="tag-row">
              {selected.players.map((player) => (
                <span key={player} className="tag tag-light">
                  {player}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-nav">
            <button className="btn btn-dark" onClick={() => step(-1)}>
              <Icon name="arrowRight" size={16} className="flip" />
              Önceki
            </button>
            <button className="btn btn-dark" onClick={() => step(1)}>
              Sonraki
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </aside>
      </div>

      <div className="role-note-grid">
        <div className="role-note">
          <span className="role-note-icon">🧠</span>
          <div>
            <strong>Pozisyonlar artık sabit değil</strong>
            <p>
              Modern futbolda bekler orta sahaya, kanatlar içe, santrforlar geriye hareket
              eder. Diziliş kâğıt üzerinde bir başlangıç noktasıdır; asıl oyun hareketle
              kurulur.
            </p>
          </div>
        </div>
        <div className="role-note">
          <span className="role-note-icon">📊</span>
          <div>
            <strong>Rol, özellikten doğar</strong>
            <p>
              Aynı dizilişte oynayan iki oyuncu farklı görevler üstlenebilir. Örneğin bir
              bek bindirme yaparken diğeri içe kapanarak "inverted full-back" olabilir.
            </p>
          </div>
        </div>
        <div className="role-note">
          <span className="role-note-icon">🔁</span>
          <div>
            <strong>Karşılıklı bağımlılık</strong>
            <p>
              Kanat, bek ve orta saha birbirini tamamlar. Birinin bıraktığı alanı diğeri
              kapatmazsa takımın dengesi bozulur.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
