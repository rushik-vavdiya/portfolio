import { useCallback, useState } from 'react'
import { isPreview } from '../utils/preview.js'

const KEY = 'portfolio-view-mode'
const valid = (value) => (value === 'job' || value === 'freelance' ? value : null)

export const validMode = valid

// The cookie lets the server render the visitor's chosen view.
function remember(mode) {
  document.cookie = `portfolio_mode=${mode ?? ''}; path=/; max-age=${mode ? 31536000 : 0}; samesite=lax`
}

export function readVisitorMode() {
  const fromLink = valid(new URLSearchParams(window.location.search).get('mode'))
  try {
    if (fromLink) localStorage.setItem(KEY, fromLink)
    const mode = fromLink ?? valid(localStorage.getItem(KEY))
    if (mode) remember(mode)
    return mode
  } catch {
    return fromLink
  }
}

// The visitor's own choice of view. `null` means "use the configured default".
export function useVisitorMode(initial = null) {
  const [mode, setState] = useState(initial)
  const setMode = useCallback((next) => {
    if (isPreview()) return setState(next)
    try {
      if (next) localStorage.setItem(KEY, next)
      else localStorage.removeItem(KEY)
    } catch {
      // Storage can be blocked. The choice still applies for this visit.
    }
    remember(next)
    setState(next)
  }, [])
  return [mode, setMode]
}
