import { useEffect, useState } from 'react'
import Icon from './Icon'
import { Blocks } from './Blocks'
import Dossier from './Dossier'
import { categories } from '../data/categories'
import { slugify } from '../lib/search-core'
import { getImageByFile } from '../lib/images'
import { asset, homeHref } from '../lib/asset'

export function ReadingBar() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="ea-reading-bar"><span style={{ width: `${pct}%` }} /></div>
}

export function ModuleHero({ module, content }) {
  const category = categories.find((c) => c.id === module.category)
  const toc = []

  if (content.parts) {
    for (const part of content.parts) {
      toc.push({ title: part.title, anchor: `bolum-${part.id}` })
    }
  } else {
    for (const b of content.blocks) {
      if (b.type === 'tabs') {
        for (const tab of b.tabs) {
          const head = tab.blocks.find((x) => x.title)
          if (head) toc.push({ title: tab.label, anchor: slugify(`${tab.label} ${head.title}`) })
        }
      } else if (b.title && b.type !== 'callout') {
        toc.push({ title: b.title, anchor: slugify(b.title) })
      }
    }
  }

  return (
    <header className="ea-module-hero" style={{ '--mod-accent': module.accent }}>
      <div className="ea-module-hero-bg" aria-hidden="true">
        <Icon name={module.icon} size={360} strokeWidth={0.6} />
      </div>
      <div className="ea-module-hero-main">
        <div className="ea-module-meta">
          <span className="ea-module-cat">{category?.label}</span>
          <span className="ea-chip ea-chip-gold">Bağımsız uygulama</span>
        </div>
        <h1>{module.title}</h1>
        <p className="ea-module-subtitle">{module.subtitle}</p>
        <p className="ea-module-lead">{content.lead || module.description}</p>
        <div className="ea-tag-row">
          {module.tags.map((t) => <span className="ea-chip" key={t}>{t}</span>)}
        </div>

        {toc.length > 0 && (
          <nav className="ea-module-toc" aria-label="İçindekiler">
            <span>İçindekiler</span>
            {toc.slice(0, 8).map((b) => (
              <a key={b.anchor} href={`#${b.anchor}`}>
                <Icon name="ChevronRight" size={12} /> {b.title}
              </a>
            ))}
          </nav>
        )}
      </div>

      <aside className="ea-module-hero-side">
        <div className="ea-emblem" style={{ '--mod-accent': module.accent }}>
          <span className="ea-emblem-ring" />
          <span className="ea-emblem-icon"><Icon name={module.icon} size={42} strokeWidth={1.4} /></span>
          <span className="ea-emblem-caption">{module.subtitle}</span>
        </div>
      </aside>
    </header>
  )
}

/** Bir modülün gövdesi: hero, banner, içerik, kapanış. Kabuk (header/footer) dışarıdan gelir. */
export default function ModuleBody({ module, content }) {
  if (!content) return <div className="ea-empty">Bu sayfa hazırlanıyor.</div>

  const bannerImage = module.image ? getImageByFile(module.image) : null

  return (
    <div className="ea-module-page">
      <ReadingBar />
      <ModuleHero module={module} content={content} />
      {module.image && (
        <figure className="ea-module-banner">
          <img src={asset(module.image)} alt={`${module.title} — temsili görsel`} loading="eager" />
          <figcaption>
            <span>{module.title}</span>
            {bannerImage?.source ? (
              <a href={bannerImage.source} target="_blank" rel="noreferrer noopener">
                Görsel: {bannerImage.license || 'Wikimedia Commons'} <Icon name="ExternalLink" size={10} />
              </a>
            ) : (
              <span>Görsel: Wikimedia Commons</span>
            )}
          </figcaption>
        </figure>
      )}
      <div className="ea-module-body">
        {content.parts ? <Dossier parts={content.parts} /> : <Blocks blocks={content.blocks} />}
      </div>
      <div className="ea-module-foot">
        <p><Icon name="BookOpen" size={16} /> Bu sayfayı bitirdin. Dizine dönüp sıradaki disiplini seçebilirsin.</p>
        <a href={homeHref()} className="ea-btn ea-btn-ghost">Tüm sayfalar <Icon name="ArrowRight" size={16} /></a>
      </div>
    </div>
  )
}
