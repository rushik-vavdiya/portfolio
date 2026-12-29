import { usePortfolio } from '../../hooks/usePortfolio.js'
import Badge from '../common/Badge.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Education() {
  const { content } = usePortfolio()
  if (!content.education.length) return null
  return (
    <Section id="education">
      <ul className="border-t border-line-strong">
        {content.education.map((item) => (
          <Reveal as="li" key={item.id} className="grid gap-2 border-b border-line py-8 md:grid-cols-12 md:gap-6">
            <p className="eyebrow md:col-span-3 md:pt-1">{item.kind}</p>
            <div className="md:col-span-7">
              <Subheading className="heading text-h3">{item.title}</Subheading>
              <p className="mt-1 text-sm font-medium text-ink">{item.place}</p>
              <p className="mt-1 text-sm">{item.detail}</p>
            </div>
            <div className="flex items-start gap-3 md:col-span-2 md:flex-col md:items-end">
              <p className="text-sm text-faint">{item.period}</p>
              {item.isSample && <Badge>{content.copy.labels.sample}</Badge>}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
