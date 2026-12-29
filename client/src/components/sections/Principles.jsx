import { usePortfolio } from '../../hooks/usePortfolio.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Principles() {
  const { content } = usePortfolio()
  return (
    <Section id="principles">
      <ul className="grid gap-grid md:grid-cols-2">
        {content.principles.map((p, i) => (
          <Reveal as="li" key={i} delay={(i % 2) * 90} className="card card-pad flex flex-col shadow-soft">
            <span aria-hidden="true" className="icon-tile heading tabular-nums">{String(i + 1).padStart(2, '0')}</span>
            <Subheading className="heading mt-6 text-h3">{p.title}</Subheading>
            <p className="mb-6 mt-3">{p.text}</p>
            {p.example && <p className="mt-auto border-t border-line pt-4 text-sm text-faint">{p.example}</p>}
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
