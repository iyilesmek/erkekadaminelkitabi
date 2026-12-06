import { useCallback, useEffect, useState } from 'react'

export const THEMES = [
  { id: 'dark', label: 'Gece', hint: 'Koyu tema', icon: 'Moon' },
  { id: 'light', label: 'Aydınlık', hint: 'Açık tema', icon: 'Sun' },
  { id: 'cream', label: 'Krem', hint: 'Sıcak kağıt tonu', icon: 'Coffee' },
]

const THEME_KEY = 'ea:theme'
const BLUE_KEY = 'ea:bluelight'

function readStored(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStored(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* depolama kapalı */
  }
}

function initialTheme() {
  const saved = readStored(THEME_KEY)
  if (saved && THEMES.some((t) => t.id === saved)) return saved
  // Kayıt yoksa sistem tercihine uy.
  try {
    if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'
  } catch {
    /* yoksay */
  }
  return 'dark'
}

const META_COLORS = { dark: '#0a0a0c', light: '#f4f1ea', cream: '#f7efe0' }

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', META_COLORS[theme] || META_COLORS.dark)
}

function applyBluelight(on) {
  if (on) document.documentElement.setAttribute('data-bluelight', 'on')
  else document.documentElement.removeAttribute('data-bluelight')
}

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme)
  const [bluelight, setBluelight] = useState(() => readStored(BLUE_KEY) === 'on')

  useEffect(() => {
    applyTheme(theme)
    writeStored(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    applyBluelight(bluelight)
    writeStored(BLUE_KEY, bluelight ? 'on' : 'off')
  }, [bluelight])

  const cycleTheme = useCallback(() => {
    setTheme((current) => {
      const index = THEMES.findIndex((t) => t.id === current)
      return THEMES[(index + 1) % THEMES.length].id
    })
  }, [])

  return {
    theme,
    setTheme,
    cycleTheme,
    bluelight,
    toggleBluelight: () => setBluelight((value) => !value),
    themes: THEMES,
  }
}
