import { usePortfolio } from '../../hooks/usePortfolio.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function NextSteps() {
  const { content, mode } = usePortfolio()
  return (
    <Section id="next">
      <ol className="grid gap-grid md:auto-cols-fr md:grid-flow-col">
        {content.nextSteps[mode].map((step, i) => (
          <Reveal as="li" key={i} delay={(i % 3) * 90} className="card card-pad text-center shadow-soft">
            <span aria-hidden="true" className="heading mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-xl text-on-accent">{i + 1}</span>
            <Subheading className="title mt-5">{step.title}</Subheading>
            <p className="mt-3">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
