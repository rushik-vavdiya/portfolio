import { Check } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { icons } from '../common/icons.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Tracks() {
  const { content } = usePortfolio()
  return (
    <Section id="tracks">
      <div className="grid gap-grid md:grid-cols-2">
        {content.tracks.map((track, i) => {
          const Icon = icons[track.icon] ?? icons.code
          return (
            <Reveal key={track.id || i} delay={(i % 2) * 100} className="card card-pad shadow-soft">
              <span aria-hidden="true" className="icon-tile"><Icon className="size-5" /></span>
              <Subheading className="heading mt-6 text-h3">{track.title}</Subheading>
              <p className="mt-3">{track.text}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-ink">
                {track.items.map((item, n) => <li key={n} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
