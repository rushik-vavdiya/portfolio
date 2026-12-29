import { usePortfolio } from '../../hooks/usePortfolio.js'
import { icons } from '../common/icons.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

const fallback = ['search', 'pen', 'code', 'shield', 'rocket', 'support']

export default function Process() {
  const { content } = usePortfolio()
  const { labels } = content.copy

  return (
    <Section id="process">
      <ol className="grid gap-grid sm:grid-cols-2 lg:grid-cols-3">
        {content.processSteps.map((step, i) => {
          const Icon = icons[step.icon] ?? icons[fallback[i % fallback.length]]
          return (
            <Reveal as="li" key={i} delay={(i % 3) * 90} className="card card-pad flex flex-col">
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="icon-tile"><Icon className="size-5" /></span>
                <span aria-hidden="true" className="heading text-h3 tabular-nums text-faint">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <Subheading className="title mt-6">{step.title}</Subheading>
              <p className="mb-5 mt-2">{step.text}</p>
              {step.output && <p className="mt-auto border-t border-line pt-4 text-sm"><span className="text-faint">{labels.output}: </span><span className="font-semibold text-ink">{step.output}</span></p>}
            </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}
