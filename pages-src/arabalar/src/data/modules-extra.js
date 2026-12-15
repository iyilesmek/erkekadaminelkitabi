import { topicsExtra } from './topics-extra.js'

const defaultMeta = {
  icon: 'BookOpen',
  category: 'Bakım',
  minutes: 9,
  level: 'Orta',
  accent: '#ff8a3d',
  progress: true,
  featured: false,
}

export const extraModules = Object.values(topicsExtra).map((topic) => ({
  slug: topic.slug,
  path: `/ogren/${topic.slug}`,
  title: topic.title,
  short: topic.meta.short,
  summary: topic.meta.summary,
  ...defaultMeta,
  category: topic.meta.category,
  minutes: topic.meta.minutes,
  level: topic.meta.level,
  accent: topic.meta.accent,
  icon: topic.meta.icon,
}))
