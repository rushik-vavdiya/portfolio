import { ShieldCheck } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import ProjectLink from '../common/ProjectLink.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Quality() {
  const { content } = usePortfolio()
  const { labels } = content.copy
  return (
    <Section id="quality">
      <ul className="grid gap-grid md:grid-cols-2">
        {content.quality.map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 2) * 90} className="card card-pad flex gap-5 shadow-soft">
            <span aria-hidden="true" className="icon-tile"><ShieldCheck className="size-5" /></span>
            <div className="flex flex-col items-start">
              <Subheading className="title">{item.title}</Subheading>
              <p className="mb-3 mt-2">{item.text}</p>
              <ProjectLink slug={item.project} label={labels.usedIn} className="mt-auto text-accent" />
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
