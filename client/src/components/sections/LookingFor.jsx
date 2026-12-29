import { Check } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Card from '../common/Card.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

const Column = ({ title, items }) => (
  <Card>
    <Subheading className="title">{title}</Subheading>
    <ul className="mt-5 space-y-3.5">{items.map((item, i) => <li key={i} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />{item}</li>)}</ul>
  </Card>
)

export default function LookingFor() {
  const { content } = usePortfolio()
  const { roles, bring, want } = content.lookingFor
  const { labels } = content.copy
  return (
    <Section id="looking">
      <ul className="flex flex-wrap gap-x-8 gap-y-1">
        {roles.map((role) => <li key={role} className="heading text-h3">{role}</li>)}
      </ul>
      <div className="mt-10 grid gap-grid md:grid-cols-2">
        <Column title={labels.bring} items={bring} />
        <Column title={labels.want} items={want} />
      </div>
    </Section>
  )
}
