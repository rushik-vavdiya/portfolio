import { useEffect, useRef } from 'react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import { at, LIGHT, LINE, PAPER, THREAD, Thread, Tick } from './sceneParts.jsx'

const DRESS = 'M20 4h20l-3 16 13 36H10l13-36z'
const TEE = 'M18 6 4 16l7 12 7-4v30h24V24l7 4 7-12L42 6c-4 7-20 7-24 0z'
const TROUSERS = 'M16 4h28l5 52H35l-5-32-5 32H11z'
const SKIRT = 'M20 8h20l12 44H8z'

// A shop opens, one piece goes into the bag, and the order is confirmed.
function Store() {
  const shelf = [[DRESS, THREAD], [TEE, LIGHT], [TROUSERS, 'var(--deep)'], [SKIRT, LIGHT], [TROUSERS, THREAD], [TEE, 'var(--deep)']]
  return (
    <>
      <rect x="60" y="62" width="420" height="336" rx="16" fill={PAPER} className="s-rise" {...at(0)} />
      {[...Array(7)].map((_, i) => (
        <path key={i} d={`M${60 + i * 60} 52h60v46a30 26 0 0 1-60 0z`} fill={i % 2 ? PAPER : THREAD} stroke={i % 2 ? LINE : 'none'} className="s-drop" {...at(0.25 + i * 0.05)} />
      ))}
      {shelf.map(([d, fill], i) => (
        <g key={i} transform={`translate(${86 + (i % 3) * 126} ${146 + Math.floor(i / 3) * 122})`}>
          <g className="s-pop" {...at(0.6 + i * 0.09)}>
            <rect width="114" height="108" rx="10" fill="#fff" stroke={LINE} strokeWidth="1.5" />
            <path d={d} transform="translate(27 24)" fill={fill} />
          </g>
        </g>
      ))}
      <g transform="translate(594 306)">
        <g className="s-pop" {...at(0.9)}>
          <g className="s-bump" {...at(2.15)}>
            <path d="M-32 -58c0-52 64-52 64 0" fill="none" stroke={PAPER} strokeWidth="7" strokeLinecap="round" />
            <path d="M-66 -60H66L76 86a8 8 0 0 1-8 8H-68a8 8 0 0 1-8-8z" fill={PAPER} />
            <path d="M-62 -38H62" stroke={THREAD} strokeWidth="3" strokeDasharray="10 7" />
          </g>
        </g>
      </g>
      <g transform="translate(239 170)"><path d={TEE} fill={LIGHT} className="s-fly" {...at(1.45)} /></g>
      <Tick x={594} y={318} r={30} delay={2.45} fill={THREAD} stroke="#fff" />
    </>
  )
}

const ROUTE = 'M356 338C392 250 446 352 492 286S556 196 616 214'

// Days are picked, then the car drives its route.
function Booking() {
  const picked = [8, 9, 10, 11]
  return (
    <>
      <rect x="60" y="66" width="318" height="318" rx="16" fill={PAPER} className="s-rise" {...at(0)} />
      <path d="M60 126V82a16 16 0 0 1 16-16h286a16 16 0 0 1 16 16v44z" fill={THREAD} className="s-rise" {...at(0)} />
      {[130, 308].map((x) => <rect key={x} x={x} y="50" width="10" height="34" rx="5" fill={LIGHT} className="s-drop" {...at(0.3)} />)}
      {[...Array(28)].map((_, i) => (
        <rect key={i} x={82 + (i % 7) * 40} y={148 + Math.floor(i / 7) * 54} width="32" height="38" rx="7" fill="#e4e9e5" className="s-fade" {...at(0.25 + i * 0.015)} />
      ))}
      {picked.map((n, i) => (
        <g key={n} transform={`translate(${82 + (n % 7) * 40} ${148 + Math.floor(n / 7) * 54})`}>
          <rect width="32" height="38" rx="7" fill={THREAD} className="s-pop" {...at(0.85 + i * 0.13)} />
        </g>
      ))}
      <g className="s-rise" {...at(1.2)}>
        <rect x="312" y="170" width="350" height="218" rx="16" fill="#fff" stroke={LINE} strokeWidth="1.5" />
        <path d="M312 262H662M312 330H662M424 170V388M548 170V388" stroke="#e7ebe8" strokeWidth="12" />
      </g>
      <Thread d={ROUTE} delay={1.8} time={1.7} />
      <circle cx="356" cy="338" r="9" fill="#fff" stroke={THREAD} strokeWidth="5" className="s-fade" {...at(1.6)} />
      <g transform="translate(616 214)">
        <g className="s-drop" {...at(1.65)}>
          <path d="M0 0C-24 -28 -22 -58 0 -58S24 -28 0 0z" fill={THREAD} />
          <circle cy="-36" r="8" fill="#fff" />
        </g>
      </g>
      <g className="s-drive" style={{ '--d': '1.8s', offsetPath: `path("${ROUTE}")` }}>
        <rect x="-25" y="-14" width="50" height="28" rx="10" fill="var(--deep)" />
        <rect x="2" y="-10" width="11" height="20" rx="4" fill={LIGHT} />
        <rect x="-18" y="-10" width="7" height="20" rx="3" fill={LIGHT} />
      </g>
      <Tick x={378} y={78} delay={3.35} />
    </>
  )
}

// A working dashboard fills in: figures, output, machines coming on.
function Business() {
  const bars = [62, 96, 78, 124, 108, 152]
  return (
    <>
      <rect x="60" y="54" width="600" height="342" rx="16" fill={PAPER} className="s-rise" {...at(0)} />
      <path d="M130 54H76a16 16 0 0 0-16 16v310a16 16 0 0 0 16 16h54z" fill={THREAD} className="s-rise" {...at(0)} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="82" y={84 + i * 48} width="26" height="26" rx="8" fill="#fff" opacity={i ? 0.35 : 1} />)}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${154 + i * 164} 78)`}>
          <g className="s-pop" {...at(0.35 + i * 0.12)}>
            <rect width="150" height="74" rx="10" fill="#fff" stroke={LINE} strokeWidth="1.5" />
            <rect x="16" y="18" width="52" height="8" rx="4" fill={LINE} />
            <rect x="16" y="40" width={[88, 66, 104][i]} height="15" rx="6" fill={i === 1 ? LIGHT : 'var(--deep)'} />
          </g>
        </g>
      ))}
      <g className="s-fade" {...at(0.6)}>
        <rect x="154" y="170" width="314" height="202" rx="10" fill="#fff" stroke={LINE} strokeWidth="1.5" />
        <rect x="482" y="170" width="152" height="202" rx="10" fill="#fff" stroke={LINE} strokeWidth="1.5" />
      </g>
      {bars.map((h, i) => <rect key={i} x={176 + i * 47} y={354 - h} width="30" height={h} rx="5" fill={i === 5 ? LIGHT : THREAD} className="s-grow" {...at(0.85 + i * 0.1)} />)}
      <Thread d="M176 280C230 226 262 262 300 214S380 214 452 184" delay={1.6} color="var(--deep)" width={3.5} />
      {[...Array(6)].map((_, i) => (
        <g key={i} transform={`translate(${520 + (i % 2) * 76} ${210 + Math.floor(i / 2) * 60})`}>
          <circle r="21" fill="none" stroke={LINE} strokeWidth="5" className="s-fade" {...at(0.7)} />
          {i !== 4 && <circle r="21" fill="none" stroke={THREAD} strokeWidth="5" className="s-pop" {...at(1.7 + i * 0.16)} />}
          {i !== 4 && <circle r="8" fill={LIGHT} className="s-pop" {...at(1.8 + i * 0.16)} />}
        </g>
      ))}
      <Tick x={652} y={62} delay={2.9} />
    </>
  )
}

// Threads run from one product to the services around it, and a signal travels down each.
function Connect() {
  const ends = [
    ['M312 200C262 176 244 128 186 118', 128, 112, <><rect x="-32" y="-21" width="64" height="42" rx="7" fill={THREAD} /><path d="M-32 -7H32" stroke="var(--deep)" strokeWidth="9" /><path d="M-22 10H0" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></>],
    ['M408 200C458 176 476 128 534 118', 592, 112, <><path d="M-24 -24H24a9 9 0 0 1 9 9V7a9 9 0 0 1-9 9H-4L-18 29V16H-24a9 9 0 0 1-9-9V-15a9 9 0 0 1 9-9z" fill={THREAD} />{[-15, 0, 15].map((x) => <circle key={x} cx={x} cy="-4" r="4" fill="#fff" />)}</>],
    ['M312 250C262 274 244 322 186 332', 128, 338, <><rect x="-32" y="-25" width="64" height="50" rx="8" fill={LIGHT} /><circle cx="14" cy="-10" r="6" fill="#fff" /><path d="M-26 18L-8 -6 6 10 13 3 26 18z" fill="var(--deep)" /></>],
    ['M408 250C458 274 476 322 534 332', 592, 338, <path d="M7 -33L-23 6H-3L-8 33 23 -8H3z" fill={THREAD} />],
  ]
  return (
    <>
      {ends.map(([d], i) => <Thread key={i} d={d} delay={0.55 + i * 0.22} time={0.8} color={LIGHT} />)}
      {ends.map(([d, x, y, icon], i) => (
        <g key={i}>
          <g transform={`translate(${x} ${y})`}>
            <g className="s-pop" {...at(1.05 + i * 0.22)}>
              <rect x="-60" y="-52" width="120" height="104" rx="18" fill={PAPER} />{icon}
            </g>
          </g>
          <circle r="7" fill={PAPER} className="s-signal" style={{ '--d': `${2.2 + i * 0.18}s`, offsetPath: `path("${d}")` }} />
        </g>
      ))}
      <g transform="translate(360 225)">
        <g className="s-pop" {...at(0)}>
          <g className="s-bump" {...at(2.1)}>
            <circle r="78" fill={PAPER} />
            <circle r="67" fill="none" stroke={THREAD} strokeWidth="3" strokeDasharray="11 8" />
            <path d="M-20 -24L-44 0L-20 24M20 -24L44 0L20 24M8 -32L-8 32" fill="none" stroke="var(--deep)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </g>
    </>
  )
}

const scenes = { store: Store, booking: Booking, business: Business, connect: Connect }
export const sceneNames = Object.keys(scenes)
// Older saved items have no scene, so each takes the next one in order.
export const sceneOf = (item, i) => (scenes[item.scene] ? item.scene : sceneNames[i % sceneNames.length])

// A drawing that plays once. `solo` starts it by itself when it scrolls into view.
// `drawing` replaces the built-in one.
export default function BuildScene({ name, drawing, solo, className }) {
  const { config, mode } = usePortfolio()
  const ref = useRef(null)
  const Scene = drawing ?? scenes[name] ?? Store

  useEffect(() => {
    if (!solo) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      ref.current?.setAttribute('data-play', '')
      io.disconnect()
    }, { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [solo])

  return (
    <svg ref={ref} viewBox="0 0 720 450" aria-hidden="true" className={cn('scene block size-full', className)} style={{ '--thread': config.theme[mode].light.accent }}>
      <Scene />
    </svg>
  )
}
