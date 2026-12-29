import { MessageCircleQuestion } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import ProjectLink from '../common/ProjectLink.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Evaluate() {
  const { content, mode } = usePortfolio()
  return (
    <Section id="evaluate">
      <ul className="flex flex-wrap justify-center gap-grid">
        {content.evaluate[mode].map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 3) * 80} className="card card-pad flex w-full flex-col items-start shadow-soft md:w-[calc(50%-var(--grid-gap)/2)] lg:w-[calc(33.333%-var(--grid-gap)*2/3)]">
            <span aria-hidden="true" className="icon-tile"><MessageCircleQuestion className="size-5" /></span>
            <Subheading className="title mt-6">{item.area}</Subheading>
            <p className="mb-4 mt-3">{item.answer}</p>
            <ProjectLink slug={item.project} className="mt-auto text-accent" />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
