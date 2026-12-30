import { Check, LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import { usePlayInView } from '../../hooks/useInView.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { icons } from '../common/icons.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

const fallback = ['search', 'pen', 'code', 'shield', 'rocket', 'support']
const two = (n) => String(n).padStart(2, '0')

// A live walk through the stages. CSS does all the timing: the end of the progress bar moves to the next
// stage, so there are no timers, and everything stops while the section is off screen.
export default function Process() {
  const { content } = usePortfolio()
  const { labels } = content.copy
  const steps = content.processSteps
  const [current, setCurrent] = useState(0)
  const ref = usePlayInView()
  const active = current < steps.length ? current : 0
  const iconOf = (step, i) => icons[step.icon] ?? icons[fallback[i % fallback.length]]

  return (
    <Section id="process">
      <Reveal>
        <div ref={ref} className="proc">
          <ol className="flex">
            {steps.map((step, i) => {
              const Icon = iconOf(step, i)
              const state = i === active ? 'now' : i < active ? 'done' : 'next'
              return (
                <li key={i} className="relative min-w-0 flex-1" data-state={state}>
                  {i < steps.length - 1 && <span aria-hidden="true" className="proc-link"><span /></span>}
                  <button type="button" onClick={() => setCurrent(i)} aria-current={state === 'now' ? 'step' : undefined} className="group relative flex w-full cursor-pointer flex-col items-center gap-3 px-1 text-center">
                    <span className="proc-node">
                      {state === 'done' ? <Check className="size-5" aria-hidden="true" /> : <Icon className="size-5" aria-hidden="true" />}
                    </span>
                    <span className="text-sm font-semibold leading-snug text-faint group-hover:text-ink group-aria-[current=step]:text-ink max-lg:sr-only">{step.title}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="card relative mt-8 overflow-hidden">
            <span aria-hidden="true" key={active} className="proc-timer" onAnimationEnd={() => setCurrent((active + 1) % steps.length)} />
            {/* Every stage is in the same cell, so the panel keeps the height of the longest one. */}
            <div className="grid">
              {steps.map((step, i) => (
                <div key={i} data-on={i === active ? '' : undefined} className="proc-panel card-pad grid items-center gap-8 [grid-area:1/1] lg:grid-cols-2 lg:gap-14">
                  <div className="proc-copy min-w-0">
                    <p className="flex items-center gap-2 text-sm font-semibold tabular-nums text-accent">
                      <span aria-hidden="true" className="proc-dot" />
                      {labels.live ?? 'Live'} · {two(i + 1)} / {two(steps.length)}
                    </p>
                    <Subheading className="heading mt-4 text-h3">{step.title}</Subheading>
                    <p className="mt-3 max-w-xl text-lead">{step.text}</p>
                  </div>
                  <div className="min-w-0 rounded-xl border border-line bg-paper p-4 sm:p-5">
                    <ul className="space-y-4">
                      {(step.tasks ?? []).map((task, n) => (
                        <li key={n} className="proc-task" style={{ '--n': n }}>
                          <span className="flex items-center gap-3">
                            <span aria-hidden="true" className="relative size-5 shrink-0">
                              <span className="proc-wait"><LoaderCircle className="size-5" /></span>
                              <span className="proc-tick"><Check className="size-3.5" /></span>
                            </span>
                            <span className="min-w-0 text-sm text-ink sm:text-[0.9375rem]">{task}</span>
                          </span>
                          <span aria-hidden="true" className="proc-bar"><span /></span>
                        </li>
                      ))}
                    </ul>
                    {step.output && (
                      <p className="proc-output mt-5 flex flex-wrap items-center gap-x-2 rounded-lg bg-accent-soft px-4 py-3 text-sm">
                        <span>{labels.output}:</span><span className="font-semibold text-ink">{step.output}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
