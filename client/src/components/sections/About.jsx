import { usePortfolio } from '../../hooks/usePortfolio.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function About() {
  const { content, mode } = usePortfolio()
  const { about, now } = content
  const { heading, lead } = about[mode]
  const highlights = about.highlights.length > 0 && (
    <ul className="flex flex-wrap justify-center gap-2">
      {about.highlights.map((item) => <li key={item} className="chip">{item}</li>)}
    </ul>
  )

  return (
    <Section id="about" title={heading} intro={lead} extra={highlights}>
      {now.length > 0 && (
        <Reveal className="card mb-grid overflow-hidden shadow-soft">
          <Subheading className="sr-only">{content.copy.labels.now}</Subheading>
          <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {now.map((item, i) => (
              <div key={i} className="bg-card p-6">
                <dt className="eyebrow">{item.label}</dt>
                <dd className="heading mt-2 text-2xl leading-tight">{item.value}</dd>
                <dd className="mt-1 text-sm">{item.note}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}
      <dl className="flex flex-wrap justify-center gap-grid">
        {about.pillars.map((pillar, i) => (
          <Reveal key={i} delay={(i % 3) * 80} className="card card-pad w-full shadow-soft md:w-[calc(50%-var(--grid-gap)/2)] lg:w-[calc(33.333%-var(--grid-gap)*2/3)]">
            <dt className="title">{pillar.title}</dt>
            <dd className="mt-3">{pillar.text}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}
