import { ArrowRight, Briefcase, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Badge from '../common/Badge.jsx'
import Image from '../common/Image.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Tags from '../common/Tags.jsx'
import Subheading from '../common/Subheading.jsx'

// Each duty gets its own numbered tile.
const List = ({ title, items }) => (
  <div>
    <Subheading level={4} className="title">{title}</Subheading>
    <ul className="mt-4 grid gap-grid sm:grid-cols-2">
      {items.map((item, i) => (
        <li key={i} className="card card-pad shadow-soft">
          <span aria-hidden="true" className="heading text-h3 text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>
          <p className="mt-3 font-medium text-ink">{item}</p>
        </li>
      ))}
    </ul>
  </div>
)

export default function Experience() {
  const { content, sections } = usePortfolio()
  const { labels } = content.copy
  const products = content.projects.filter((p) => p.image)

  return (
    <Section id="experience">
      <ol className="space-y-stack">
        {content.experience.map((role) => (
          <Reveal as="li" key={role.id} className="grid gap-grid lg:grid-cols-12 lg:gap-10">
            <div className="card card-pad min-w-0 self-start shadow-soft lg:sticky lg:top-28 lg:col-span-4">
              <span aria-hidden="true" className="icon-tile"><Briefcase className="size-5" /></span>
              <p className="eyebrow mt-5">{role.duration}</p>
              <Subheading className="heading mt-2 text-h2">{role.position}</Subheading>
              <p className="mt-1 text-lead font-medium text-ink">{role.company}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.isSample ? <Badge>{labels.sample}</Badge> : role.type && <span className="chip gap-2"><span aria-hidden="true" className="size-2 rounded-full bg-success" />{role.type}</span>}
              </div>
              <div className="mt-6 border-t border-line pt-5"><Tags items={role.technologies} /></div>
            </div>
            <div className="min-w-0 space-y-8 lg:col-span-8">
              {role.responsibilities.length > 0 && <List title={labels.responsibilities} items={role.responsibilities} />}
              {role.contributions.length > 0 && <List title={labels.contributions} items={role.contributions} />}
            </div>
          </Reveal>
        ))}
      </ol>

      {products.length > 0 && (
        <div className="mt-stack border-t border-line-strong pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Subheading className="heading text-h3">{content.copy.navigation.pages.projects}</Subheading>
            {sections.includes('projects') && <Link to="/projects" className="link text-accent">{labels.allProjects}<ArrowRight className="size-4" aria-hidden="true" /></Link>}
          </div>
          <ul className="mt-6 grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.slug}>
                <Link to={`/projects/${p.slug}`} className="group block">
                  <span className="zoom block overflow-hidden rounded-xl border border-line-strong shadow-soft"><Image src={p.image} alt="" width={1440} height={900} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[16/10] w-full object-cover object-top" /></span>
                  <span className="title mt-3 block group-hover:text-accent">{p.name}</span>
                  <span className="block text-sm">{p.category}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}
