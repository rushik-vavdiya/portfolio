import { useEffect, useRef } from 'react'

let shared

function show(node) {
  node.dataset.shown = ''
  shared?.unobserve(node)
}

// One observer serves every reveal on the page.
function observer() {
  shared ??= new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && show(entry.target)),
    { rootMargin: '0px 0px -40px 0px' },
  )
  return shared
}

// Marks the element with data-shown the first time it scrolls into view, without re-rendering React.
export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node || 'shown' in node.dataset) return
    if (typeof IntersectionObserver === 'undefined' || node.closest('.opening') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show(node)
      return
    }
    const io = observer()
    io.observe(node)
    // Keyboard users can reach content before it has scrolled into view.
    const onFocus = () => show(node)
    node.addEventListener('focusin', onFocus, { once: true })
    return () => {
      io.unobserve(node)
      node.removeEventListener('focusin', onFocus)
    }
  }, [])

  return ref
}

// Calls `change(visible)` whenever the element enters or leaves the screen, or the tab is hidden.
export function watchVisibility(node, change) {
  let onScreen = false
  const report = () => change(onScreen && !document.hidden)
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    report()
  })
  io.observe(node)
  document.addEventListener('visibilitychange', report)
  return () => {
    io.disconnect()
    document.removeEventListener('visibilitychange', report)
  }
}

// Runs CSS animations inside the element only while it is on screen.
export function usePlayInView() {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    return watchVisibility(node, (visible) => node.toggleAttribute('data-playing', visible))
  }, [])
  return ref
}
