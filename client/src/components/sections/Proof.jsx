import { usePortfolio } from '../../hooks/usePortfolio.js'
import ProjectLink from '../common/ProjectLink.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'
import ProofDemo from './ProofDemo.jsx'

// Wide and narrow tiles swap sides on each row.
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

// Each claim is shown at work, with the project that proves it underneath.
export default function Proof() {
  const { content, mode } = usePortfolio()
  const { labels } = content.copy
  return (
    <Section id="proof">
      <ul className="grid gap-grid lg:grid-cols-12">
        {content.proof[mode].map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 2) * 90} className={`card flex flex-col overflow-hidden ${spans[i % 4]}`}>
            <ProofDemo name={item.demo} text={item.evidence} />
            <div className="card-pad flex flex-1 flex-col">
              <Subheading className="heading text-h3">{item.claim}</Subheading>
              <p className="mb-4 mt-3 max-w-xl flex-1">{item.evidence}</p>
              <div className="flex flex-wrap items-center gap-x-3 text-sm">
                <span className="text-faint">{labels.checkIt}</span>
                <ProjectLink slug={item.project} className="text-accent" />
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
