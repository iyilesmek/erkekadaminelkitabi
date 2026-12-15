/**
 * Arama çekirdeği.
 *
 * Bu dosya BİLİNÇLİ olarak hiçbir modül içeriğini import etmez.
 * Böylece bağımsız modül derlemeleri yalnızca kendi içeriğini paketler.
 *
 * Performans notu: kayıtlar bir kez küçük harfe çevrilip `_haystack` alanında
 * saklanır. Böylece her tuş vuruşunda yüz binlerce karakter yeniden
 * küçültülmez (200+ bölümlü sitelerde ölçülebilir kazanç).
 */

const blockText = (block) => {
  const parts = [block.title, block.intro, block.body, block.text]
  if (block.items) {
    for (const item of block.items) {
      parts.push(item.title, item.subtitle, item.body, item.q, item.a, item.label)
      if (item.tools) parts.push(...item.tools)
      if (item.steps) parts.push(...item.steps)
      if (item.bullets) parts.push(...item.bullets)
      if (item.timestamps) parts.push(...item.timestamps.map((t) => t.label))
    }
  }
  if (block.rows) parts.push(...block.rows.flatMap((r) => Object.values(r)))
  if (Array.isArray(block.columns)) parts.push(...block.columns.map((c) => c.label))
  if (block.groups) {
    for (const g of block.groups) {
      parts.push(g.label, ...(g.items || []))
    }
  }
  if (block.tabs) {
    for (const t of block.tabs) parts.push(t.label, ...t.blocks.flatMap(blockText))
  }
  return parts.filter(Boolean).join(' ')
}

export function slugify(text) {
  return String(text)
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ş', 's')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .replaceAll('â', 'a')
    .replaceAll('î', 'i')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const normalize = (value) => String(value || '').toLocaleLowerCase('tr-TR')

/** Tek bir modülün içeriğinden arama kaydı üretir. */
export function buildModuleIndex(module, content) {
  const push = (entry) => {
    // Arama sırasında tekrar tekrar küçültmemek için bir kez hazırla.
    entries.push({
      ...entry,
      _title: normalize(entry.title),
      _haystack: normalize(`${entry.title} ${entry.subtitle} ${entry.text}`),
    })
  }

  const entries = []

  push({
    type: 'module',
    moduleId: module.id,
    title: module.title,
    subtitle: module.subtitle,
    text: [module.tagline, module.description, ...(module.tags || [])].join(' '),
    path: module.path,
  })

  const walk = (blocks, contextTitle, prefix = '') => {
    for (const block of blocks) {
      const anchor = block.title ? slugify(`${prefix} ${block.title}`) : (prefix ? slugify(prefix) : '')
      if (block.title) {
        push({
          type: 'başlık',
          moduleId: module.id,
          title: block.title,
          subtitle: contextTitle && contextTitle !== block.title ? `${module.title} — ${contextTitle}` : module.title,
          text: blockText(block),
          path: `${module.path}#${anchor}`,
        })
      }
      if (block.type === 'videos' && block.items) {
        for (const item of block.items) {
          push({
            type: 'video',
            moduleId: module.id,
            title: item.title,
            subtitle: `${module.title} — video`,
            text: [item.channel, item.description].filter(Boolean).join(' '),
            path: `${module.path}#${anchor || slugify('videolar')}`,
          })
        }
      }
      if (block.type === 'tabs') {
        for (const tab of block.tabs) {
          walk(tab.blocks, tab.label, `${prefix} ${tab.label}`)
        }
      }
    }
  }

  if (!content) return entries

  if (content.parts) {
    for (const part of content.parts) {
      push({
        type: 'bölüm',
        moduleId: module.id,
        title: part.title,
        subtitle: module.title,
        text: [part.intro, blockText(part.blocks)].filter(Boolean).join(' '),
        path: `${module.path}#bolum-${part.id}`,
      })
      walk(part.blocks, part.title, '')
    }
  } else {
    walk(content.blocks || [], null)
  }

  return entries
}

/** Kayıt listesi üzerinde puanlı arama. */
export function searchIn(index, query, limit = 14) {
  const q = normalize(query).trim()
  if (!q) return []

  const terms = q.split(/\s+/).filter(Boolean)
  const results = []

  for (const entry of index) {
    let score = 0
    let matched = true

    for (const term of terms) {
      if (!entry._haystack.includes(term)) {
        matched = false
        break
      }
      score += entry._title.includes(term) ? 6 : 1
    }

    if (!matched) continue
    if (entry.type === 'module') score += 4
    results.push({ entry, score })
  }

  results.sort((a, b) => b.score - a.score)

  return results.slice(0, limit).map(({ entry }) => {
    // Arama alanları dışarı sızmasın.
    const { _title, _haystack, ...rest } = entry
    return rest
  })
}
