import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

const KEY = 'portfolio-scheme'

export function readScheme() {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export function useColorScheme(defaultScheme, allowToggle) {
  const [choice, setChoice] = useState(null)
  const scheme = (allowToggle && choice) || defaultScheme

  // The stored choice is applied after hydration, so server and client markup match.
  useLayoutEffect(() => {
    const stored = readScheme()
    if (stored) setChoice(stored)
  }, [])

  useEffect(() => {
    if (!choice && readScheme() && allowToggle) return
    document.documentElement.dataset.theme = scheme
  }, [scheme, choice, allowToggle])

  const toggle = useCallback(() => {
    const next = scheme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Storage can be blocked. The theme still switches for this visit.
    }
    setChoice(next)
  }, [scheme])

  return [scheme, toggle]
}
