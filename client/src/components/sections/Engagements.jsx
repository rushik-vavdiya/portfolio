import { ArrowRight } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Button from '../common/Button.jsx'
import Card from '../common/Card.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Engagements() {
  const { content, sections } = usePortfolio()
  const { labels } = content.copy
  return (
    <Section id="engagements">
      <div className="grid gap-grid lg:grid-cols-3">
        {content.engagements.map((item, i) => (
          <Card as="article" lift key={i} delay={i * 60} className="flex flex-col">
            <Subheading className="heading text-h3">{item.title}</Subheading>
            <p className="mt-3">{item.fit}</p>
            <ol className="mt-7 flex-1 space-y-3.5">
              {item.steps.map((step, n) => (
                <li key={n} className="flex items-center gap-3 text-ink">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-caption font-semibold text-accent">{n + 1}</span>{step}
                </li>
              ))}
            </ol>
            {sections.includes('contact') && (
              <Button to="/contact" state={{ subject: item.cta }} variant="secondary" icon={ArrowRight} className="mt-8">{labels.askEngagement}<span className="sr-only">: {item.title}</span></Button>
            )}
          </Card>
        ))}
      </div>
    </Section>
  )
}
