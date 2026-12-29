import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { drawStitch, stitchLetters } from '../../utils/stitches.js'

const SIZE = 960
const SEW_MS = 3600
const FONT = '"Newsreader Variable", "Newsreader Fallback", Georgia, serif'

// An embroidery hoop where the monogram is sewn stitch by stitch. It draws once, then rests,
// so nothing keeps running while the visitor reads. Shown when there is no profile photo.
function Monogram({ text, accent, run, onDone }) {
  const canvas = useRef(null)
  const needle = useRef(null)

  useEffect(() => {
    const ctx = canvas.current.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let live = true
    const sew = () => {
      if (!live) return
      const stitches = stitchLetters(text, SIZE, FONT, 6)
      const last = [...text].length - 1
      const color = (s) => (last > 0 && s[4] === last ? accent : '#17201c')
      ctx.clearRect(0, 0, SIZE, SIZE)
      ctx.lineCap = 'round'
      let done = 0
      let begin
      const step = (now) => {
        begin ??= now
        const t = still ? 1 : Math.min(1, (now - begin) / SEW_MS)
        const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2
        const target = Math.round(eased * stitches.length)
        for (; done < target; done++) drawStitch(ctx, stitches[done], color(stitches[done]), 5.6)
        const tip = stitches[done - 1]
        if (tip) needle.current.style.transform = `translate(${(tip[2] / SIZE) * 100}%, ${(tip[3] / SIZE) * 100}%)`
        needle.current.style.opacity = t < 1 ? 1 : 0
        if (t < 1) frame = requestAnimationFrame(step)
        else onDone()
      }
      frame = requestAnimationFrame(step)
    }
    const ready = document.fonts?.load(`500 100px ${FONT}`, text) ?? Promise.resolve()
    const timer = setTimeout(() => ready.then(sew, sew), still ? 0 : 450)
    return () => {
      live = false
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [text, accent, run, onDone])

  return (
    <>
      <canvas ref={canvas} width={SIZE} height={SIZE} className="absolute inset-0 size-full" />
      <span ref={needle} className="hoop-needle pointer-events-none absolute inset-0 opacity-0">
        <span className="absolute -left-1.5 -top-1.5 size-3 rounded-full border-2 border-white bg-[#17201c] shadow-soft" />
      </span>
    </>
  )
}

export default function Hoop() {
  const { config, content, brand, mode } = usePortfolio()
  const [run, setRun] = useState(0)
  const [done, setDone] = useState(false)
  const finish = useRef(() => setDone(true)).current
  const { accent } = config.theme[mode].light

  return (
    <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-[27rem] lg:mr-0">
      <div className="hoop-ring relative aspect-square">
        {/* The screw that tightens the hoop. */}
        <span aria-hidden="true" className="absolute -top-4 left-1/2 h-7 w-12 -translate-x-1/2 rounded-md bg-[#d9b98a] shadow-soft" />
        <span aria-hidden="true" className="absolute -top-2.5 left-1/2 h-2.5 w-20 -translate-x-1/2 rounded-full bg-[#b9bfbc]" />
        <div className="absolute inset-0 rounded-full bg-[#d9b98a] p-3 shadow-lift sm:p-4">
          <div className="cloth relative size-full overflow-hidden rounded-full">
            <div aria-hidden="true" className="absolute inset-0"><Monogram key={mode} text={brand.monogram} accent={accent} run={run} onDone={finish} /></div>
            <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 size-full">
              <circle cx="50" cy="50" r="45" fill="none" stroke={accent} strokeWidth="0.7" strokeDasharray="2.6 1.7" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
      {content.copy.hero.stitchAgain && (
        <button type="button" disabled={!done} onClick={() => { setDone(false); setRun((n) => n + 1) }} className="link mx-auto mt-4 flex cursor-pointer transition-opacity duration-300 disabled:pointer-events-none disabled:opacity-0">
          <RotateCcw className="size-4" aria-hidden="true" />{content.copy.hero.stitchAgain}
        </button>
      )}
    </div>
  )
}
