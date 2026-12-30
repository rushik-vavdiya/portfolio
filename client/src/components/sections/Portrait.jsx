import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { watchVisibility } from '../../hooks/useInView.js'
import { createReader } from '../../utils/portraitPoints.js'
import Image from '../common/Image.jsx'

const RATIO = 5 / 7

// The photo is only read, never shown. Fine particles float over the hero, flow together and form the
// portrait, then make way for the mouse. Works with any photo, and only runs while it is on screen.
export default function Portrait({ photo, alt }) {
  const { content } = usePortfolio()
  const frame = useRef(null)
  const picture = useRef(null)
  const canvas = useRef(null)
  const replay = useRef(() => {})
  const [stage, setStage] = useState('wait')

  useEffect(() => {
    const root = frame.current
    const view = canvas.current
    const img = root.querySelector('img')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cleanup = []
    let live = true

    async function begin() {
      const reader = createReader()
      cleanup.push(reader.stop)
      if (!img.complete) await new Promise((r) => { img.onload = r; img.onerror = r })
      const { prepareParticles, SETTLED } = await import('../../utils/particles.js')
      if (!live) return
      const createParticles = prepareParticles(view)
      const size = picture.current.getBoundingClientRect()
      const points = await reader.read(img, RATIO, size.width, size.height)
      if (!live) return
      const particles = createParticles(points)
      cleanup.push(particles.destroy)

      const mouse = { x: -999, y: -999, power: 0, tiltX: 0, tiltY: 0 }
      const aim = { x: -999, y: -999, power: 0, tiltX: 0, tiltY: 0 }
      let clock = still ? SETTLED + 1 : 0
      let scatter = false
      let settled = false
      let last = 0
      let request = 0
      let visible = false

      const fit = () => {
        const outer = view.getBoundingClientRect()
        const inner = picture.current.getBoundingClientRect()
        if (particles.resize(outer.width, outer.height, { x: inner.left - outer.left, y: inner.top - outer.top, width: inner.width, height: inner.height }) !== false) particles.draw(clock, mouse)
        else if (!request) particles.draw(clock, mouse)
      }
      fit()
      const watcher = new ResizeObserver(fit)
      watcher.observe(view)
      cleanup.push(() => watcher.disconnect())

      // A portrait at rest is drawn again when the theme changes.
      const themed = new MutationObserver(() => particles.draw(clock, mouse))
      themed.observe(document.documentElement, { attributeFilter: ['data-theme'] })
      cleanup.push(() => themed.disconnect())

      const lost = () => setStage('plain')
      view.addEventListener('webglcontextlost', lost)
      cleanup.push(() => view.removeEventListener('webglcontextlost', lost))

      if (still) {
        setStage('done')
        return
      }

      const step = (now) => {
        request = 0
        // Once the portrait has settled and the mouse is away, it only breathes, so half the frames are enough.
        if (settled && !scatter && !aim.power && mouse.power < 0.01 && last && now - last < 30) return wake()
        // A pause in another tab or a slow frame never skips ahead.
        const passed = last ? Math.min(0.05, (now - last) / 1000) : 0.016
        last = now
        if (scatter) {
          // Replaying lets the portrait blow apart before it forms again.
          clock = Math.min(clock, SETTLED) - passed * 3.6
          if (clock <= 1) scatter = false
        } else clock += passed
        if (!settled && !scatter && clock >= SETTLED) {
          settled = true
          setStage('done')
        }
        const follow = 1 - Math.exp(-passed * 9)
        for (const key of ['x', 'y', 'power', 'tiltX', 'tiltY']) mouse[key] += (aim[key] - mouse[key]) * follow
        particles.draw(clock, mouse)
        wake()
      }
      const wake = () => {
        if (visible && !request) request = requestAnimationFrame(step)
      }
      replay.current = () => {
        scatter = true
        settled = false
        setStage('draw')
      }

      const hero = root.closest('section') ?? root
      // Scrolling only marks the boxes as old. They are measured when the mouse next moves over the hero,
      // which is at most once per frame, and never while the hero is off screen.
      let outerBox = null
      let innerBox = null
      const forget = () => { outerBox = null }
      const move = (e) => {
        if (e.pointerType !== 'mouse') return
        if (!outerBox) {
          outerBox = view.getBoundingClientRect()
          innerBox = picture.current.getBoundingClientRect()
        }
        aim.x = e.clientX - outerBox.left
        aim.y = e.clientY - outerBox.top
        if (aim.power === 0) [mouse.x, mouse.y] = [aim.x, aim.y]
        aim.power = 1
        aim.tiltX = Math.max(-1, Math.min(1, (e.clientX - innerBox.left - innerBox.width / 2) / innerBox.width))
        aim.tiltY = Math.max(-1, Math.min(1, (e.clientY - innerBox.top - innerBox.height / 2) / innerBox.height))
      }
      const leave = () => { aim.power = aim.tiltX = aim.tiltY = 0 }
      hero.addEventListener('pointermove', move)
      hero.addEventListener('pointerleave', leave)
      window.addEventListener('scroll', forget, { passive: true })
      window.addEventListener('resize', forget)
      cleanup.push(() => {
        hero.removeEventListener('pointermove', move)
        hero.removeEventListener('pointerleave', leave)
        window.removeEventListener('scroll', forget)
        window.removeEventListener('resize', forget)
        cancelAnimationFrame(request)
      })
      cleanup.push(watchVisibility(root, (now) => {
        visible = now
        last = 0
        cancelAnimationFrame(request)
        request = 0
        if (now && !clock) setStage('draw')
        wake()
      }))
    }

    // Without WebGL, or permission to read the picture, it is shown in grey instead.
    const timer = requestAnimationFrame(() => begin().catch(() => live && setStage('plain')))
    return () => {
      live = false
      cancelAnimationFrame(timer)
      cleanup.forEach((fn) => fn())
    }
  }, [photo])

  return (
    <div ref={frame} data-stage={stage} className="portrait relative mx-auto w-full max-w-[24rem] sm:max-w-[28rem] lg:mr-0 lg:max-w-[33rem] xl:mr-6">
      <div aria-hidden="true" className="portrait-light pointer-events-none absolute" />
      <canvas ref={canvas} aria-hidden="true" className="portrait-field pointer-events-none absolute" />
      <div ref={picture} className="relative aspect-[5/7]">
        <Image src={photo} alt={alt} priority sizes="(min-width: 1024px) 33rem, (min-width: 640px) 28rem, 100vw" className="portrait-photo pointer-events-none absolute inset-0 size-full object-cover object-top" />
      </div>
      {content.copy.hero.drawAgain && (
        <button type="button" disabled={stage !== 'done'} onClick={() => replay.current()} className="absolute bottom-6 right-0 inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-ink transition-opacity duration-700 hover:border-accent disabled:pointer-events-none disabled:opacity-0">
          <RotateCcw className="size-4" aria-hidden="true" />{content.copy.hero.drawAgain}
        </button>
      )}
    </div>
  )
}
