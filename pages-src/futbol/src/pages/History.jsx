import SectionHeader from '../components/SectionHeader'
import { eras, timeline } from '../data/history'

export default function History() {
  return (
    <div className="page">
      <SectionHeader
        eyebrow="Zaman çizgisi"
        title="Futbolun tarihi"
        description="1863’te yazılan kurallardan 2026 Dünya Kupası’na uzanan bir yolculuk. Futbolun nasıl bir İngiliz okul oyunundan dünyanın en büyük kültürel olgusuna dönüştüğünü keşfet."
      >
        <span className="header-badge">📜 160+ yıllık hikâye</span>
      </SectionHeader>

      <section className="era-grid">
        {eras.map((era) => (
          <article
            key={era.title}
            className="era-card"
            style={{ '--era-color': era.color }}
          >
            <span className="era-icon">{era.icon}</span>
            <h2>{era.title}</h2>
            <p>{era.text}</p>
          </article>
        ))}
      </section>

      <div className="timeline">
        {timeline.map((item, index) => (
          <article
            key={`${item.year}-${item.title}`}
            className={`timeline-item ${index % 2 === 0 ? 'is-left' : 'is-right'}`}
          >
            <div className="timeline-marker">
              <span>{item.icon}</span>
            </div>
            <div className="timeline-card">
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="closing-banner history-closing">
        <div>
          <span className="eyebrow">Bugün</span>
          <h2>Futbol hâlâ yazılıyor.</h2>
          <p>
            Veri analizi, yapay zekâ, yeni turnuva formatları ve küresel yatırımlar oyunu
            dönüştürmeye devam ediyor. Sıradaki büyük hikâye ne olacak?
          </p>
        </div>
        <div className="closing-actions">
          <span className="timeline-end">2025 →</span>
        </div>
      </div>
    </div>
  )
}
