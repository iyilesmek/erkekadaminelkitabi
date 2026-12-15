import { useCallback, useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* storage full / disabled */
    }
  }, [key, value])

  return [value, setValue]
}

export function useVisited() {
  const [visited, setVisited] = useLocalStorage('ea:visited', [])
  const markVisited = useCallback(
    (id) => {
      setVisited((prev) => (prev.includes(id) ? prev : [...prev, id]))
    },
    [setVisited],
  )
  return { visited, markVisited }
}
