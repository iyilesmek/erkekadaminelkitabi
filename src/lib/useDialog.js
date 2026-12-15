import { useEffect, useRef } from 'react'

/**
 * Erişilebilir modal davranışı: Esc ile kapatma, odak tuzağı, odağı geri verme
 * ve arka plan kaydırmasını kilitleme.
 *
 * Kullanım:
 *   const ref = useDialog({ open, onClose })
 *   <div ref={ref} role="dialog" aria-modal="true">…
 */
export function useDialog({ open, onClose, initialFocusSelector }) {
  const containerRef = useRef(null)
  const previousFocus = useRef(null)

  useEffect(() => {
    if (!open) return

    previousFocus.current = document.activeElement
    const container = containerRef.current

    const focusables = () => {
      if (!container) return []
      return Array.from(
        container.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement)
    }

    // İlk odağı taşı: arama alanı varsa ona, yoksa ilk odaklanabilir öğeye.
    const target =
      (initialFocusSelector && container?.querySelector(initialFocusSelector)) || focusables()[0] || container
    if (target && typeof target.focus === 'function') {
      requestAnimationFrame(() => target.focus())
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose?.()
        return
      }
      if (event.key !== 'Tab') return

      const items = focusables()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown, true)

    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      document.body.style.overflow = previousOverflow
      const back = previousFocus.current
      if (back && typeof back.focus === 'function') back.focus()
    }
  }, [open, onClose, initialFocusSelector])

  return containerRef
}
