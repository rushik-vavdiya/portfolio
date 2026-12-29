import { useId } from 'react'

export const PAPER = '#f6f7f4'
export const LINE = '#d5dcd7'
export const THREAD = 'var(--thread)' // the accent for light areas
export const LIGHT = 'var(--accent)' // the accent for deep areas

export const at = (d, more) => ({ style: { '--d': `${d}s`, ...more } })

// A dashed thread that is sewn along its path. The mask is what moves, so the stitches stay still.
export function Thread({ d, delay, time = 1.2, color = THREAD, width = 4 }) {
  const id = useId()
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="450">
        <path d={d} pathLength="1" fill="none" stroke="#fff" strokeWidth={width * 4} className="s-draw" {...at(delay, { '--t': `${time}s` })} />
      </mask>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray="13 8" mask={`url(#${id})`} />
    </>
  )
}

export const Tick = ({ x, y, r = 26, delay, fill = LIGHT, stroke = 'var(--on-accent)' }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="s-pop" {...at(delay)}>
      <circle r={r} fill={fill} />
      <path d={`M${-r * 0.42} ${r * 0.04}l${r * 0.3} ${r * 0.32}l${r * 0.56} ${-r * 0.64}`} fill="none" stroke={stroke} strokeWidth={r * 0.17} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
)
