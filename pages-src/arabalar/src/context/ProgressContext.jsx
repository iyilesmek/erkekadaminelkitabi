import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { learningModules } from '../data/modules'

const STORAGE_KEY = 'otoakademi-progress-v1'
const ProgressContext = createContext(null)

function readCompleted() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export function ProgressProvider({ children }) {
  const [completed, setCompleted] = useState(readCompleted)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
  }, [completed])

  const toggleModule = useCallback((slug) => {
    setCompleted((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    )
  }, [])

  const markComplete = useCallback((slug) => {
    setCompleted((current) => (current.includes(slug) ? current : [...current, slug]))
  }, [])

  const resetProgress = useCallback(() => setCompleted([]), [])

  const value = useMemo(() => {
    const doneCount = learningModules.filter((module) => completed.includes(module.slug)).length
    return {
      completed,
      doneCount,
      total: learningModules.length,
      percent: Math.round((doneCount / learningModules.length) * 100),
      isComplete: (slug) => completed.includes(slug),
      toggleModule,
      markComplete,
      resetProgress,
    }
  }, [completed, markComplete, resetProgress, toggleModule])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress, ProgressProvider içinde kullanılmalıdır')
  return context
}

export function useChecklist(id) {
  const storageKey = `otoakademi-checklist-${id}`
  const [checked, setChecked] = useState(() => {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || '[]')
      return Array.isArray(value) ? value : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(checked))
  }, [checked, storageKey])

  const toggle = (index) => {
    setChecked((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    )
  }

  return { checked, toggle, clear: () => setChecked([]) }
}
