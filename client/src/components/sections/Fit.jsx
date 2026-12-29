import { Check, Minus } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Deep from '../common/Deep.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

const List = ({ title, items, icon: Icon }) => (
  <>
    <Subheading className="heading text-h3">{title}</Subheading>
    <ul className="mt-7 space-y-5">
      {items.map((item, i) => <li key={i} className="flex gap-4 text-ink"><Icon className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}
    </ul>
  </>
)

// One panel cut in two: who this suits, and who it does not.
export default function Fit() {
  const { content, mode } = usePortfolio()
  const { yes, no } = content.fit[mode]
  const { labels } = content.copy
  return (
    <Section id="fit">
      <Reveal className="grid overflow-hidden rounded-2xl border border-line-strong md:grid-cols-[3fr_2fr]">
        <Deep className="p-7 sm:p-10 lg:p-14"><List title={labels.goodFit} items={yes} icon={Check} /></Deep>
        <div className="bg-card p-7 sm:p-10 lg:p-14"><List title={labels.badFit} items={no} icon={Minus} /></div>
      </Reveal>
    </Section>
  )
}
