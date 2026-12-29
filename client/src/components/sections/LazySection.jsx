import { Suspense, useEffect, useRef, useState } from 'react'
import { sectionRegistry } from './registry.js'

const HEIGHT = 720
const Placeholder = () => <div aria-hidden="true" style={{ minHeight: HEIGHT }} />

// Sections near the top render at once. Lower ones mount as they approach the screen.
export default function LazySection({ id, eager, ...props }) {
  const Section = sectionRegistry[id]
  const ref = useRef(null)
  const [near, setNear] = useState(() => eager || Section.isLoaded() || import.meta.env.SSR || typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (near || !ref.current) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '900px 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [near])

  if (!near) return <div ref={ref} aria-hidden="true" style={{ minHeight: HEIGHT }} />
  return (
    <Suspense fallback={<Placeholder />}>
      <Section {...props} />
    </Suspense>
  )
}
