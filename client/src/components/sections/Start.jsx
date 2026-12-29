import { usePortfolio } from '../../hooks/usePortfolio.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

// The first weeks, in order.
export default function Start() {
  const { content, mode } = usePortfolio()
  return (
    <Section id="start">
      <ol className="grid gap-grid sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {content.firstWeeks[mode].map((step, i) => (
          <Reveal as="li" key={i} delay={(i % 4) * 80} className="card card-pad border-t-4 border-t-accent shadow-soft">
            <p className="eyebrow">{step.when}</p>
            <Subheading className="title mt-3">{step.title}</Subheading>
            <p className="mt-3">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
