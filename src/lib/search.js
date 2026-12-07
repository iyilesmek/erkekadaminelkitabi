import { modules } from '../data/modules'
import { moduleContent } from '../data/content'
import { buildModuleIndex, searchIn, slugify } from './search-core'

export { slugify }

export const searchIndex = modules.flatMap((module) => buildModuleIndex(module, moduleContent[module.id]))

export function searchAll(query, limit = 14) {
  return searchIn(searchIndex, query, limit)
}
