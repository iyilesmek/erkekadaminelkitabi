import { topics } from '../data/topics'
import { glossary } from '../data/glossary'
import { models } from '../data/models'
import { bodyTypes } from '../data/bodyTypes'
import { engines } from '../data/engines'
import { segments, crossoverSegments } from '../data/segments'
import { warningLights } from '../data/warningLights'
import { videos } from '../data/videos'
import { allModules } from '../data/modules'
import { brandProfiles, marketPeriods } from '../data/turkiyePazari'

export function normalize(value) {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function buildIndex() {
  const items = []
  const seen = new Set()

  const add = (item) => {
    const key = `${item.path}|${item.title}|${item.subtitle || ''}`
    if (seen.has(key)) return
    seen.add(key)
    items.push({ ...item, searchText: normalize(`${item.title} ${item.subtitle || ''} ${item.keywords || ''}`) })
  }

  for (const module of allModules) {
    add({
      title: module.title,
      subtitle: module.short,
      path: module.path,
      category: module.category,
      icon: module.icon,
      keywords: module.summary,
    })
  }

  for (const topic of Object.values(topics)) {
    add({
      title: topic.title,
      subtitle: topic.intro.slice(0, 108) + '…',
      path: `/ogren/${topic.slug}`,
      category: 'Ders',
      icon: 'BookOpen',
      keywords: topic.takeaways.join(' '),
    })
    for (const section of topic.sections) {
      if (section.title) {
        add({
          title: section.title,
          subtitle: topic.title,
          path: `/ogren/${topic.slug}`,
          category: 'Ders başlığı',
          icon: 'BookOpen',
          keywords: JSON.stringify(section).slice(0, 900),
        })
      }
    }
  }

  for (const body of bodyTypes) {
    add({
      title: body.name,
      subtitle: body.tagline,
      path: '/kasa-tipleri',
      category: 'Kasa tipi',
      icon: 'CarFront',
      keywords: body.summary + ' ' + body.examples.join(' '),
    })
  }

  for (const engine of engines) {
    add({
      title: engine.name,
      subtitle: engine.subtitle,
      path: '/motorlar',
      category: 'Motor tipi',
      icon: engine.icon,
      keywords: engine.how + ' ' + engine.bestFor,
    })
  }

  for (const segment of [...segments, ...crossoverSegments]) {
    add({
      title: `${segment.code} Segmenti — ${segment.name}`,
      subtitle: segment.length,
      path: '/segmentler',
      category: 'Segment',
      icon: 'Ruler',
      keywords: segment.summary + ' ' + segment.examples.join(' '),
    })
  }

  for (const light of warningLights) {
    add({
      title: light.name,
      subtitle: light.meaning,
      path: '/gosterge-paneli',
      category: 'Uyarı ışığı',
      icon: light.icon,
      keywords: light.action,
    })
  }

  for (const model of models) {
    add({
      title: model.name,
      subtitle: `${model.bodyType} · ${model.segment} · ${model.origin}`,
      path: `/modeller/${model.id}`,
      category: 'Model',
      icon: 'Car',
      keywords: `${model.summary} ${model.features} ${model.why}`,
    })
  }

  for (const term of glossary) {
    add({
      title: term.term,
      subtitle: term.definition,
      path: '/sozluk',
      category: `Sözlük · ${term.category}`,
      icon: 'BookOpen',
      keywords: term.definition,
    })
  }

  for (const video of videos) {
    add({
      title: video.title,
      subtitle: video.description,
      path: '/videolar',
      category: 'Video ders',
      icon: 'PlayCircle',
      keywords: video.category,
    })
  }

  for (const period of marketPeriods) {
    add({
      title: `${period.label} otomobil satışları`,
      subtitle: `${period.brands[0].name} lider · ${period.asOf}`,
      path: `/turkiye-pazari?donem=${period.id}`,
      category: 'Türkiye pazarı',
      icon: 'TrendingUp',
      keywords: `${period.brands.map((brand) => brand.name).join(' ')} ${period.models.map((model) => model.name).join(' ')}`,
    })
  }

  for (const [key, brand] of Object.entries(brandProfiles)) {
    add({
      title: `${brand.name} — Türkiye pazarı`,
      subtitle: brand.tagline,
      path: `/turkiye-pazari?marka=${key}`,
      category: 'Marka',
      icon: 'TrendingUp',
      keywords: `${brand.story} ${brand.models.join(' ')} ${brand.reasons.join(' ')} ${brand.watch}`,
    })
  }

  return items
}

export const searchIndex = buildIndex()

export function searchItems(query, limit = 10) {
  const normalized = normalize(query)
  if (!normalized) return []

  return searchIndex
    .map((item) => {
      const title = normalize(item.title)
      let score = 0
      if (title === normalized) score += 100
      else if (title.startsWith(normalized)) score += 60
      else if (title.includes(normalized)) score += 35
      if (item.searchText.includes(normalized)) score += 12
      const words = normalized.split(' ').filter(Boolean)
      score += words.filter((word) => item.searchText.includes(word)).length * 2
      return { item, score }
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.item)
}
