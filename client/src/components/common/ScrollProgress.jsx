import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// A thread pulled along the header as the page is read. CSS drives it where scroll timelines exist.
export default function ScrollProgress() {
  const bar = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (CSS.supports('animation-timeline: scroll()')) return
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current.style.transform = `translateX(${(max > 0 ? Math.min(1, window.scrollY / max) : 0) * 100 - 100}%)`
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  return (
    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
      <span ref={bar} className="scroll-progress stitch block" />
    </span>
  )
}
