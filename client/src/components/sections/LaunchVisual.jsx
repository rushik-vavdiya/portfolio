import { useEffect, useRef } from 'react'
import { watchVisibility } from '../../hooks/useInView.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { icons } from '../common/icons.js'

const BARS = [30, 46, 38, 62, 52, 78, 96]
const TILE = 176
const laneX = (i) => i * (TILE + 16)
const centre = (i) => laneX(i) + TILE / 2

// Founder hero: what the software does, in three rows. Something comes in, one system handles it, and the work is done.
// Without JavaScript, or with reduced motion, it shows the finished state.
export default function LaunchVisual() {
  const { config, content, mode } = usePortfolio()
  const { launchIn, launchSystem, launchOut, launchLive, launchFlow } = content.copy.hero
  const lanes = launchFlow.slice(0, 3)
  const count = lanes.length
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !count) return
    const parts = [...root.querySelectorAll('[data-lane]')]
    const paint = (started) => {
      root.style.setProperty('--p', started / count)
      parts.forEach((part) => part.toggleAttribute('data-on', Number(part.dataset.lane) < started))
    }
    // Opens on the finished picture, clears it, then runs one lane at a time and rests on the result.
    let started = count
    let timer
    const next = () => {
      started = started >= count ? 0 : started + 1
      paint(started)
      timer = setTimeout(next, started === 0 ? 700 : started === count ? 4200 : 1900)
    }
    const stop = watchVisibility(root, (visible) => {
      clearTimeout(timer)
      if (visible) timer = setTimeout(next, 1500)
    })
    return () => {
      stop()
      clearTimeout(timer)
    }
  }, [count])

  return (
    <div ref={ref} role="img" aria-label={lanes.map((l) => `${l.label}: ${l.row}, ${l.done}`).join('. ')} className="lanes mx-auto w-full max-w-[35rem] lg:mr-0" style={{ '--thread': config.theme[mode].light.accent }}>
      <svg viewBox="0 0 560 556" aria-hidden="true" className="block w-full overflow-visible">
        <text x="0" y="17" className="lane-caption">{launchIn}</text>
        <text x="0" y="550" className="lane-caption">{launchOut}</text>

        {/* The threads that join the rows, and what travels along them. */}
        {lanes.map((_, i) => (
          <g key={i} data-lane={i} data-on="">
            {[`M${centre(i)} 118V180`, `M${centre(i)} 390V440`].map((d, n) => (
              <g key={d}>
                <path d={d} stroke="var(--line-strong)" strokeWidth="2.5" strokeDasharray="7 6" />
                <path d={d} pathLength="1" stroke="var(--accent)" strokeWidth="3" className="lane-line" style={{ '--d': n ? '1s' : '0.15s' }} />
                <circle r="7" fill="var(--accent)" className="lane-packet" style={{ '--d': n ? '1s' : '0.15s', offsetPath: `path("${d}")` }} />
              </g>
            ))}
          </g>
        ))}

        {/* What comes in. */}
        {lanes.map((lane, i) => {
          const Icon = icons[lane.icon] ?? icons.cart
          return (
            <g key={i} transform={`translate(${laneX(i)} 30)`}>
              <g data-lane={i} data-on="" className="lane-source">
                <rect width={TILE} height="88" rx="16" className="lane-tile" />
                <Icon x={TILE / 2 - 15} y="14" width="30" height="30" strokeWidth={1.7} className="lane-icon" />
                <text x={TILE / 2} y="72" textAnchor="middle" className="lane-label">{lane.label}</text>
              </g>
            </g>
          )
        })}

        {/* One system handles it. */}
        <g transform="translate(0 180)">
          <rect width="560" height="210" rx="18" fill="#fbfaf9" className="lane-window" />
          <path d="M18 0H542A18 18 0 0 1 560 18V40H0V18A18 18 0 0 1 18 0z" fill="var(--thread)" />
          {[0, 1, 2].map((i) => <circle key={i} cx={22 + i * 15} cy="20" r="4.500" fill="#fff" opacity="0.55" />)}
          <text x="280" y="26" textAnchor="middle" className="lane-title">{launchSystem}</text>
          {launchLive && <g><circle cx="488" cy="20" r="5" fill="#fff" className="lane-live" /><text x="500" y="25.500" className="lane-small" fill="#fff">{launchLive}</text></g>}

          {lanes.map((lane, i) => (
            <g key={i} transform={`translate(18 ${54 + i * 49})`}>
              <rect width="318" height="42" rx="10" fill="none" stroke="#d8d3cf" strokeWidth="1.500" strokeDasharray="5 5" />
              <g data-lane={i} data-on="" className="lane-row">
                <rect width="318" height="42" rx="10" fill="#fff" stroke="#ddd8d4" strokeWidth="1.500" />
                <rect x="9" y="9" width="24" height="24" rx="7" fill="var(--thread)" />
                <path d="M15 21.500l4.500 4.500 8-9" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
                <text x="46" y="27" className="lane-row-text">{lane.row}</text>
              </g>
            </g>
          ))}

          <rect x="352" y="54" width="190" height="140" rx="10" fill="#fff" stroke="#ddd8d4" strokeWidth="1.500" />
          {[0, 1].map((i) => <path key={i} d={`M366 ${96 + i * 38}H528`} stroke="#ece8e5" strokeWidth="1.500" />)}
          {BARS.map((h, i) => <rect key={i} x={368 + i * 23} y={182 - h} width="15" height={h} rx="4" fill={i === BARS.length - 1 ? 'var(--accent)' : 'var(--thread)'} className="lane-bar" style={{ transitionDelay: `${700 + i * 40}ms` }} />)}
        </g>

        {/* What gets done. */}
        {lanes.map((lane, i) => (
          <g key={i} transform={`translate(${laneX(i)} 440)`}>
            <rect width={TILE} height="86" rx="16" className="lane-tile" />
            <circle cx={TILE / 2} cy="30" r="14" fill="none" stroke="var(--line-strong)" strokeWidth="2.500" strokeDasharray="5 4" />
            <g data-lane={i} data-on="" className="lane-result">
              <rect width={TILE} height="86" rx="16" fill="#fff" />
              <g className="lane-tick"><circle cx={TILE / 2} cy="30" r="15" fill="var(--thread)" /><path d={`M${TILE / 2 - 7} 30.500l5 5 9-10.500`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
              <text x={TILE / 2} y="69" textAnchor="middle" className="lane-done">{lane.done}</text>
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}
