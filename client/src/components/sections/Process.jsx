import { Check } from 'lucide-react'
import { useState } from 'react'
import { usePlayInView } from '../../hooks/useInView.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { icons } from '../common/icons.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'
import ProcessWindow from './ProcessWindow.jsx'

const fallback = ['search', 'pen', 'code', 'shield', 'rocket', 'support']

// One product is built in front of the visitor as the stages play. CSS does the timing: the end of a hidden
// animation moves to the next stage, so there are no timers, and everything waits while it is off screen.
export default function Process() {
  const { content } = usePortfolio()
  const { labels } = content.copy
  const steps = content.processSteps
  const [current, setCurrent] = useState(0)
  const ref = usePlayInView()
  const active = current < steps.length ? current : 0

  return (
    <Section id="process">
      <Reveal>
        <div ref={ref} className="proc grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <span aria-hidden="true" key={active} className="proc-timer" onAnimationEnd={() => setCurrent((active + 1) % steps.length)} />

          <div className="min-w-0 lg:order-2 lg:col-span-7">
            <ProcessWindow stage={active % 6} notes={steps[0]?.tasks ?? []} />
            {/* Every caption is in the same cell, so the height never jumps. */}
            <div className="mt-6 grid">
              {steps.map((step, i) => (
                <div key={i} data-on={i === active ? '' : undefined} className="proc-caption [grid-area:1/1]">
                  <Subheading className="heading text-h3">{step.title}</Subheading>
                  <p className="mt-2 max-w-2xl text-lead">{step.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {(step.tasks ?? []).map((task, n) => (
                      <li key={n} className="proc-task chip gap-1.5" style={{ '--n': n }}><Check className="size-3.5 text-accent" aria-hidden="true" />{task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <ol className="relative grid auto-rows-[4.5rem] lg:col-span-5">
            {/* Slides to the active row. All rows are the same height. */}
            <li aria-hidden="true" className="proc-marker" style={{ transform: `translateY(${active * 100}%)` }} />
            {steps.map((step, i) => {
              const Icon = icons[step.icon] ?? icons[fallback[i % fallback.length]]
              const state = i === active ? 'now' : i < active ? 'done' : 'next'
              return (
                <li key={i} data-state={state} className="relative min-w-0">
                  <button type="button" onClick={() => setCurrent(i)} aria-current={state === 'now' ? 'step' : undefined} className="group flex size-full cursor-pointer items-center gap-4 px-3 text-left">
                    <span className="proc-node">{state === 'done' ? <Check className="size-5" aria-hidden="true" /> : <Icon className="size-5" aria-hidden="true" />}</span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-body group-hover:text-ink group-aria-[current=step]:text-ink">{step.title}</span>
                      {step.output && <span className="proc-output block truncate text-sm text-faint">{labels.output}: {step.output}</span>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </Reveal>
    </Section>
  )
}
