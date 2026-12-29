import { usePortfolio } from '../../hooks/usePortfolio.js'
import { icons } from '../common/icons.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Skills() {
  const { content } = usePortfolio()
  return (
    <Section id="skills">
      <ul className="flex flex-wrap justify-center gap-grid">
        {content.skillGroups.map((group, i) => {
          const Icon = icons[group.icon] ?? icons.code
          return (
            <Reveal as="li" key={group.id} delay={(i % 3) * 80} className="card card-pad w-full shadow-soft md:w-[calc(50%-var(--grid-gap)/2)] lg:w-[calc(33.333%-var(--grid-gap)*2/3)]">
              <span aria-hidden="true" className="icon-tile"><Icon className="size-5" /></span>
              <Subheading className="heading mt-5 text-h3">{group.title}</Subheading>
              <p className="mt-1 text-sm text-faint">{group.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                {group.items.map((item) => <li key={item} className="chip">{item}</li>)}
              </ul>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
