import { useCallback, useEffect, useState } from 'react'
import { readJson, writeJson } from './storage.js'

/**
 * localStorage + (mobilde) Capacitor Preferences aynalı kalıcı durum.
 * Web ve mobil aynı şemayı (`ea:*` anahtarları) kullanır.
 */
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => readJson(key, initial))

  useEffect(() => {
    writeJson(key, value)
  }, [key, value])

  return [value, setValue]
}

export function useVisited() {
  const [visited, setVisited] = useLocalStorage('ea:visited', [])
  const markVisited = useCallback(
    (id) => {
      setVisited((prev) => (Array.isArray(prev) && prev.includes(id) ? prev : [...(Array.isArray(prev) ? prev : []), id]))
    },
    [setVisited],
  )
  return { visited: Array.isArray(visited) ? visited : [], markVisited }
}
