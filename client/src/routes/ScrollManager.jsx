import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// Every new page starts at the top. The first load keeps the browser's own position.
export default function ScrollManager() {
  const { key } = useLocation()
  const first = useRef(key)
  useLayoutEffect(() => {
    if (first.current === key) return
    first.current = null
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [key])
  return null
}
