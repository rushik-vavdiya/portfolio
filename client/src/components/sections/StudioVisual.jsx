import { memo, useState } from 'react'
import { Lock } from 'lucide-react'
import { usePlayInView } from '../../hooks/useInView.js'
import { cn } from '../../utils/cn.js'
import { screens } from './studioScreens.jsx'

// Just enough colouring for the short samples: keywords, strings, then tags and function names.
const TOKENS = /(\b(?:export|default|async|function|const|return|await|if)\b)|("[^"]*")|(<\/?[A-Za-z]\w*|\b\w+(?=\())/g
const COLORS = ['text-[#c792ea]', 'text-[#c3e88d]', 'text-[#82aaff]']
function paint(line) {
  const parts = []
  let from = 0
  for (const match of line.matchAll(TOKENS)) {
    if (match.index > from) parts.push(line.slice(from, match.index))
    parts.push(<span key={match.index} className={COLORS[match.slice(1).findIndex(Boolean)]}>{match[0]}</span>)
    from = match.index + match[0].length
  }
  return [...parts, line.slice(from)]
}

// The pages never change, so only their layer is updated when the turn passes on.
const Page = memo(function Page({ of: Content }) { return <Content /> })

// Founder hero: a laptop, a phone and the code behind them, taking turns through each kind of product.
// The bar on the current label times the turn and hands over when it fills, so it stops when the hero is
// off screen and never starts with reduced motion. Choosing a label stops the turns.
// Only transform and opacity move. Styles are under .studio in index.css.
export default function StudioVisual() {
  const ref = usePlayInView()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const shown = (i) => (i === active ? '' : undefined)
  const choose = (i) => { setActive(i); setAuto(false) }

  return (
    <div ref={ref} className="studio relative mx-auto w-full max-w-[50rem] select-none lg:mr-0">
      <div role="group" aria-label="What I build" className="relative mb-5 flex flex-wrap justify-center gap-2 lg:justify-end">
        {screens.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === active} onClick={() => choose(i)} className={cn('relative min-h-9 cursor-pointer overflow-hidden rounded-full border px-3.5 text-[0.8125rem] font-semibold transition-colors lg:max-2xl:px-2.5 lg:max-2xl:text-xs', i === active ? 'border-accent bg-card text-ink' : 'border-line-strong text-body hover:text-ink')}>
            {s.label}
            {i === active && auto && <span aria-hidden="true" className="studio-timer absolute inset-x-0 bottom-0 h-0.5 bg-accent" onAnimationEnd={() => setActive((active + 1) % screens.length)} />}
          </button>
        ))}
      </div>

      <div role="img" aria-label={`Example on a laptop and a phone: ${screens[active].label}`} className="relative">
        <div aria-hidden="true">
          <div className="studio-glow absolute -inset-x-[8%] -inset-y-[6%]" />

          <div className="studio-laptop relative ml-auto w-[94%]">
            <div className="mx-[6%] rounded-t-[1.1rem] border border-[#4a5263] bg-[#07090e] p-[1.6%] pb-[2%] shadow-lift">
              <div className="studio-screen relative aspect-[16/10] overflow-hidden rounded-[0.4rem] bg-white">
                <div className="absolute inset-x-0 top-0 flex h-[5cqw] items-center gap-[1cqw] border-b border-[#dfe4ec] bg-[#f3f5f9] px-[2cqw]">
                  {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} className="size-[1.4cqw] rounded-full" style={{ background: c }} />)}
                  <span className="mx-auto flex w-[40cqw] items-center justify-center gap-[0.8cqw] rounded-full bg-white py-[0.6cqw] text-[1.4cqw] text-[#5c6679]"><Lock className="size-[1.3cqw]" />{screens[active].url}</span>
                </div>
                {screens.map(({ id, Desktop }, i) => <div key={id} data-on={shown(i)} className="studio-layer absolute inset-x-0 bottom-0 top-[5cqw] overflow-hidden"><Page of={Desktop} /></div>)}
              </div>
            </div>
            <div className="studio-base relative h-[clamp(0.6rem,2.2cqw,1rem)] rounded-b-[1rem] rounded-t-[0.15rem]"><span className="absolute left-1/2 top-0 h-[45%] w-[15%] -translate-x-1/2 rounded-b-md bg-[#7d8595]" /></div>
          </div>

          <div className="studio-code absolute -bottom-[41%] left-0 w-[46%] overflow-hidden rounded-xl border border-white/15 bg-[#0b1020] shadow-lift">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-[1.6cqi] py-[1.1cqi]">
              {[0, 1, 2].map((i) => <span key={i} className="size-[1.1cqi] rounded-full bg-white/20" />)}
              <span className="ml-2 text-[1.5cqi] text-[#9aa5bd]">{screens[active].file}</span>
            </div>
            <pre key={active} className="h-[25.8cqi] px-[1.6cqi] py-[1.5cqi] font-mono text-[1.38cqi] leading-[1.65] text-[#d6deeb]">
              {screens[active].code.split('\n').map((line, i) => (
                <span key={i} className="studio-line block" style={{ '--n': i }}><span className="mr-[1em] inline-block w-[1.6em] text-right text-white/25">{i + 1}</span>{paint(line)}</span>
              ))}
            </pre>
          </div>

          <div className="studio-phone absolute -bottom-[33%] right-0 w-[20%] rounded-[clamp(0.8rem,3.4cqi,1.6rem)] border border-[#5a6375] bg-[#07090e] p-[0.9%] shadow-lift">
            <div className="studio-screen relative aspect-[9/19] overflow-hidden rounded-[clamp(0.6rem,2.8cqi,1.3rem)] bg-white">
              {screens.map(({ id, Phone }, i) => <div key={id} data-on={shown(i)} className="studio-layer absolute inset-0 overflow-hidden"><Page of={Phone} /></div>)}
              <span className="absolute left-1/2 top-[3cqw] h-[8cqw] w-[32cqw] -translate-x-1/2 rounded-full bg-[#07090e]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
