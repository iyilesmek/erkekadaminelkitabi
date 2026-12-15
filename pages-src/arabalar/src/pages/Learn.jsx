import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, learningModules, resourceModules } from '../data/modules'
import { useProgress } from '../context/ProgressContext'
import { Icon } from '../components/Icon'
import { ModuleCard } from '../components/ModuleCard'
import { PageHeader } from '../components/PageHeader'
import { ProgressRing } from '../components/ProgressRing'

export function Learn() {
  const [category, setCategory] = useState('Tümü')
  const [onlyDone, setOnlyDone] = useState(false)
  const { percent, doneCount, total, isComplete, resetProgress } = useProgress()

  const modules = useMemo(() => {
    return learningModules.filter((module) => {
      if (category !== 'Tümü' && module.category !== category) return false
      if (onlyDone && !isComplete(module.slug)) return false
      return true
    })
  }, [category, onlyDone, isComplete])

  const handleReset = () => {
    if (window.confirm('Tüm öğrenme ilerlemen ve kontrol listelerin sıfırlansın mı?')) {
      resetProgress()
      Object.keys(localStorage)
        .filter((key) => key.startsWith('otoakademi-checklist-'))
        .forEach((key) => localStorage.removeItem(key))
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Öğrenme yolu"
        title="Sıfırdan başla, adım adım ilerle."
        intro="Temel mekanikten trafik kurallarına kadar 12 modül. Her modül kısa, görsel ve interaktif; tamamladıkça ilerlemen bu cihazda saklanır."
        icon="GraduationCap"
        meta={[`${total} modül`, '12-15 dk / modül', 'Başlangıçtan ileri seviyeye']}
      >
        <div className="learn-progress-row">
          <ProgressRing value={percent} size={64} />
          <div className="learn-progress-copy">
            <strong>{doneCount} / {total} modül tamamlandı</strong>
            <span>{percent === 100 ? 'Tebrikler, tüm modülleri bitirdin!' : 'Kaldığın yerden devam edebilirsin.'}</span>
          </div>
          <div className="learn-progress-track">
            <span style={{ width: `${percent}%` }} />
          </div>
          {doneCount > 0 && (
            <button className="text-button" onClick={handleReset}>
              <Icon name="RotateCcw" size={15} /> Sıfırla
            </button>
          )}
        </div>
      </PageHeader>

      <div className="filter-bar">
        <div className="filter-chips">
          {categories.map((item) => (
            <button
              key={item}
              className={`filter-chip ${category === item ? 'is-active' : ''}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <button className={`filter-toggle ${onlyDone ? 'is-active' : ''}`} onClick={() => setOnlyDone((value) => !value)}>
          <Icon name="CircleCheck" size={16} /> Sadece tamamlananlar
        </button>
      </div>

      {modules.length > 0 ? (
        <div className="module-grid learn-grid">
          {modules.map((module) => (
            <ModuleCard key={module.slug} module={module} index={learningModules.indexOf(module)} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Icon name="CircleHelp" size={36} />
          <h2>Bu filtrede modül yok.</h2>
          <p>Farklı bir kategori seç veya “Sadece tamamlananlar” filtresini kapat.</p>
          <button className="button button-ghost" onClick={() => { setCategory('Tümü'); setOnlyDone(false) }}>
            Filtreleri temizle
          </button>
        </div>
      )}

      <section className="home-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Kaynaklar</span>
            <h2>Ders dışı ama işine yarayacak</h2>
            <p>Model kütüphanesi, sözlük, videolar ve testlerle bilgini derinleştir.</p>
          </div>
        </div>
        <div className="resource-grid">
          {resourceModules.map((module) => (
            <Link to={module.path} key={module.slug} className="resource-card" style={{ '--resource-accent': module.accent }}>
              <span className="resource-icon"><Icon name={module.icon} size={22} /></span>
              <div>
                <h3>{module.title}</h3>
                <p>{module.summary}</p>
              </div>
              <span className="resource-cta">
                {module.short} <Icon name="ArrowRight" size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
