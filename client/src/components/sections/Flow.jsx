import { useState } from 'react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

// One request followed through the stack. Every step shares a grid cell, so choosing one never moves the page.
export default function Flow() {
  const { content } = usePortfolio()
  const steps = content.requestFlow
  const [chosen, setActive] = useState(0)
  const active = Math.min(chosen, steps.length - 1)
  const done = `${((active + 0.5) / steps.length) * 100}%`

  return (
    <Section id="flow" deep>
      <div className="relative">
        <span aria-hidden="true" className="stitch absolute inset-x-0 top-[1.3125rem] hidden opacity-30 lg:block" />
        <span aria-hidden="true" className="flow-thread stitch absolute inset-x-0 top-[1.3125rem] hidden lg:block" style={{ clipPath: `inset(0 calc(100% - ${done}) 0 0)` }} />
        <ol className="relative grid grid-cols-3 gap-x-2 gap-y-6 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
          {steps.map((step, i) => (
            <li key={i}>
              <button type="button" aria-pressed={i === active} aria-controls="flow-detail" onClick={() => setActive(i)} className="group flex w-full cursor-pointer flex-col items-center gap-3 text-center">
                <span className={cn('press flex size-11 items-center justify-center rounded-full border-2 font-semibold', i <= active ? 'border-accent bg-accent text-on-accent' : 'border-line-strong bg-paper text-ink group-hover:border-accent')}>{i + 1}</span>
                <span className={cn('text-sm font-semibold sm:text-base', i === active ? 'text-accent' : 'text-ink')}>{step.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div id="flow-detail" aria-live="polite" className="mt-10 grid rounded-2xl bg-card p-7 sm:p-10 lg:mt-14 lg:p-14">
        {steps.map((step, i) => (
          <div key={i} aria-hidden={i !== active} className={cn('col-start-1 row-start-1 grid gap-4 lg:grid-cols-[2fr_3fr] lg:gap-12', i === active ? 'fade-in' : 'invisible')}>
            <Subheading className="heading text-h2">{step.tool}</Subheading>
            <p className="max-w-xl text-lead lg:pt-2">{step.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
