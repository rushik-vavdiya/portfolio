import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { serviceGroups, servicePath } from '../../utils/services.js'
import { icons } from '../common/icons.js'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

// A card for every service, under its group. The whole card opens the service's own page.
export default function Services() {
  const { content } = usePortfolio()
  return (
    <Section id="services">
      <div className="space-y-stack">
        {serviceGroups(content.services).map((group) => (
          <div key={group.name}>
            {group.name && <Subheading className="heading mb-6 border-b border-line pb-3 text-h3">{group.name}</Subheading>}
            <ul className="grid gap-grid sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((service, i) => {
                const Icon = icons[service.icon] ?? icons.code
                return (
                  <Reveal as="li" key={service.slug} delay={(i % 3) * 70}>
                    <Link to={servicePath(service)} className="card card-pad card-lift group flex h-full flex-col items-start shadow-soft hover:border-accent">
                      <span aria-hidden="true" className="icon-tile"><Icon className="size-5" /></span>
                      <Subheading level={4} className="title mt-5">{service.name}</Subheading>
                      <p className="mb-4 mt-2">{service.description}</p>
                      <span className="link mt-auto text-accent">{content.copy.servicePage.details}<ArrowRight className="size-4" aria-hidden="true" /></span>
                    </Link>
                  </Reveal>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
