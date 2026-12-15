import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { topics } from '../data/topics'
import { learningModules } from '../data/modules'
import { lessonHeroes } from '../data/lessonImages'
import { Icon } from '../components/Icon'
import { ModuleFooter, PageHeader } from '../components/PageHeader'
import { TopicRenderer } from '../components/TopicRenderer'

export function TopicPage() {
  const { slug } = useParams()
  const topic = topics[slug]
  const module = learningModules.find((item) => item.slug === slug)
  const [reading, setReading] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setReading(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!topic || !module) {
    return (
      <div className="empty-state">
        <Icon name="CircleHelp" size={38} />
        <h1>Modül bulunamadı.</h1>
        <p>Aradığın ders taşınmış veya adresi yanlış olabilir.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="reading-progress" style={{ width: `${reading}%` }} />
      <PageHeader
        eyebrow={topic.eyebrow}
        title={topic.title}
        intro={topic.intro}
        icon={module.icon}
        accent={module.accent}
        photo={lessonHeroes[slug]}
        photoAlt={`${topic.title} ders görseli`}
        meta={[module.level, `${module.minutes} dakika`, `${topic.takeaways.length} ana çıkarım`]}
      />

      <TopicRenderer sections={topic.sections} />

      <section className="takeaways-card">
        <div className="takeaways-head">
          <span className="takeaway-icon"><Icon name="Sparkles" size={22} /></span>
          <div>
            <span className="section-kicker">Aklında kalsın</span>
            <h2>Bu modülün özeti</h2>
          </div>
        </div>
        <ul>
          {topic.takeaways.map((item) => (
            <li key={item}>
              <Icon name="CircleCheck" size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <ModuleFooter slug={slug} />
    </div>
  )
}
