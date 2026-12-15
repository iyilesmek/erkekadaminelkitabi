import { Link } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'
import { Icon } from './Icon'

export function ModuleCard({ module, index, compact = false }) {
  const { isComplete } = useProgress()
  const done = module.progress && isComplete(module.slug)

  return (
    <Link
      to={module.path}
      className={`module-card ${compact ? 'is-compact' : ''} ${done ? 'is-done' : ''}`}
      style={{ '--card-accent': module.accent }}
    >
      <div className="module-card-top">
        <span className="module-icon">
          <Icon name={module.icon} size={22} />
        </span>
        {index !== undefined && <span className="module-index">{String(index + 1).padStart(2, '0')}</span>}
        {done && (
          <span className="module-done">
            <Icon name="CircleCheck" size={15} /> Tamam
          </span>
        )}
      </div>
      <div className="module-card-body">
        <span className="module-category">{module.category}{module.minutes ? ` · ${module.minutes} dk` : ''}</span>
        <h3>{module.title}</h3>
        <p>{module.short || module.summary}</p>
      </div>
      <div className="module-card-foot">
        <span>{module.progress ? (done ? 'Tekrar et' : 'Modülü aç') : 'Keşfet'}</span>
        <Icon name="ArrowUpRight" size={17} />
      </div>
    </Link>
  )
}
