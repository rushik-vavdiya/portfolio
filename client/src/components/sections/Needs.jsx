import { ClipboardCheck } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

// Things to prepare before work starts.
export default function Needs() {
  const { content } = usePortfolio()
  return (
    <Section id="needs">
      <ul className="flex flex-wrap justify-center gap-grid">
        {content.clientNeeds.map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 3) * 80} className="card card-pad flex w-full gap-4 shadow-soft md:w-[calc(50%-var(--grid-gap)/2)] lg:w-[calc(33.333%-var(--grid-gap)*2/3)]">
            <span aria-hidden="true" className="icon-tile"><ClipboardCheck className="size-5" /></span>
            <div>
              <Subheading className="title">{item.title}</Subheading>
              <p className="mt-2">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
