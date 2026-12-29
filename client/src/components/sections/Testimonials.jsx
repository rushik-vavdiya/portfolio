import { usePortfolio } from '../../hooks/usePortfolio.js'
import TestimonialCard from '../cards/TestimonialCard.jsx'
import Section from '../common/Section.jsx'

export default function Testimonials() {
  const { content } = usePortfolio()
  const hasSamples = content.testimonials.some((t) => t.isSample)
  if (!content.testimonials.length) return null
  return (
    <Section id="testimonials" intro={hasSamples ? content.copy.labels.sampleTestimonials : undefined}>
      <div className="grid gap-grid lg:grid-cols-3">
        {content.testimonials.map((item, i) => (
          <TestimonialCard key={item.id} item={item} delay={i * 60} project={content.projects.find((p) => p.slug === item.project)} />
        ))}
      </div>
    </Section>
  )
}
