import { PackageCheck } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

// What the client keeps.
export default function Handover() {
  const { content } = usePortfolio()
  return (
    <Section id="handover" deep>
      <ul className="grid gap-grid sm:grid-cols-2 lg:grid-cols-3">
        {content.handover.map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 3) * 80} className="card card-pad">
            <PackageCheck aria-hidden="true" className="size-7 text-accent" strokeWidth={1.6} />
            <Subheading className="title mt-5">{item.title}</Subheading>
            <p className="mt-2">{item.text}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
