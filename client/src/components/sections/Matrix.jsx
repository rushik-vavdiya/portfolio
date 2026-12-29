import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

// Built from the project stacks, so it can never claim more than the projects do.
export default function Matrix() {
  const { content } = usePortfolio()
  const { projects } = content
  const { labels } = content.copy
  const count = (name) => projects.filter((p) => p.stack.includes(name)).length
  const tech = [...new Set(projects.flatMap((p) => p.stack))].sort((a, b) => count(b) - count(a))
  const [active, setActive] = useState(null)
  const uses = (p) => !active || p.stack.includes(active)

  return (
    <Section id="matrix">
      <div role="group" aria-label={labels.technologies} className="flex flex-wrap gap-2">
        {tech.map((name) => (
          <button key={name} type="button" aria-pressed={active === name} onClick={() => setActive(active === name ? null : name)} className={cn('press min-h-11 cursor-pointer rounded-full border px-4 text-sm font-medium', active === name ? 'border-accent bg-accent text-on-accent' : 'border-line-strong text-ink hover:border-ink')}>
            {name}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{active && projects.filter(uses).map((p) => p.name).join(', ')}</p>
      <div className="mt-10 grid gap-grid md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.slug} className={cn('card card-pad dim flex flex-col', !uses(p) && 'opacity-35')}>
            <Subheading className="heading text-h3">{p.name}</Subheading>
            <p className="mt-1 text-sm text-faint">{p.stack.length} {labels.technologies}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((s) => <li key={s} className={cn('chip', s === active && 'border-accent bg-accent-soft text-accent')}>{s}</li>)}
            </ul>
            <div className="mt-auto pt-6">
              <Link to={`/projects/${p.slug}`} className="link">{labels.caseStudy}<span className="sr-only">: {p.name}</span><ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
