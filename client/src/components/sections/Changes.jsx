import { Check, X } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import ProjectLink from '../common/ProjectLink.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'

// Each card puts the old way of working above what replaces it.
export default function Changes() {
  const { content } = usePortfolio()
  const { labels } = content.copy
  return (
    <Section id="changes">
      <ul className="grid gap-grid md:grid-cols-2">
        {content.changes.map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 2) * 100} className="card flex flex-col overflow-hidden shadow-soft md:last:odd:col-span-2">
            <div className="flex gap-4 border-b border-line bg-sunken p-6">
              <X className="mt-1 size-5 shrink-0 text-faint" aria-hidden="true" />
              <div>
                <p className="text-caption text-faint">{labels.before}</p>
                <p className="mt-1">{item.before}</p>
              </div>
            </div>
            <div className="flex flex-1 gap-4 p-6">
              <Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="flex flex-1 flex-col items-start">
                <p className="eyebrow">{labels.after}</p>
                <p className="heading mb-3 mt-1 text-h3">{item.after}</p>
                <ProjectLink slug={item.project} label={labels.seeIn} className="mt-auto text-accent" />
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
