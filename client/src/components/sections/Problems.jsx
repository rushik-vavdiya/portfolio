import { usePortfolio } from '../../hooks/usePortfolio.js'
import ProjectLink from '../common/ProjectLink.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

// Questions and answers taken from each case study.
export default function Problems() {
  const { content } = usePortfolio()
  const { labels } = content.copy
  const items = content.projects.flatMap((p) => p.challenges.filter((c) => c.question && c.answer).map((c) => ({ ...c, slug: p.slug })))
  return (
    <Section id="problems">
      <ul className="grid gap-grid md:grid-cols-2">
        {items.map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 2) * 90} className="card card-pad flex flex-col items-start shadow-soft">
            <Subheading className="title">{item.question}</Subheading>
            <p className="mt-3">{item.answer}</p>
            {item.tradeoff && <p className="mt-4 rounded-lg bg-sunken p-4 text-sm"><span className="font-semibold text-ink">{labels.tradeoff}: </span>{item.tradeoff}</p>}
            <ProjectLink slug={item.slug} className="mt-auto pt-3 text-accent" />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
