import { BadgeCheck, Eye, KeyRound, UserRound } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

const marks = [UserRound, Eye, BadgeCheck, KeyRound]

export default function Strengths() {
  const { content, mode } = usePortfolio()
  return (
    <Section id="strengths">
      <ul className="grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
        {content.strengths[mode].items.map((item, i) => {
          const Icon = marks[i % marks.length]
          return (
            <Reveal as="li" key={i} delay={(i % 4) * 80} className="card card-pad shadow-soft">
              <span aria-hidden="true" className="icon-tile"><Icon className="size-5" /></span>
              <Subheading className="title mt-6">{item.title}</Subheading>
              <p className="mt-3">{item.text}</p>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
