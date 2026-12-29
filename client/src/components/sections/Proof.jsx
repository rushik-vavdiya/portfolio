import { ShieldCheck } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import ProjectLink from '../common/ProjectLink.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

// Each claim sits above the evidence for it.
export default function Proof() {
  const { content, mode } = usePortfolio()
  const { labels } = content.copy
  return (
    <Section id="proof">
      <ul className="grid gap-grid sm:grid-cols-2 xl:grid-cols-4">
        {content.proof[mode].map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 4) * 80} className="card card-pad flex flex-col items-start">
            <span aria-hidden="true" className="icon-tile"><ShieldCheck className="size-5" /></span>
            <Subheading className="title mt-6">{item.claim}</Subheading>
            <p className="mb-6 mt-3 flex-1">{item.evidence}</p>
            <p className="w-full border-t border-line pt-4 text-sm text-faint">{labels.checkIt}</p>
            <ProjectLink slug={item.project} className="text-accent" />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
