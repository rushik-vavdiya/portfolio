import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { pagePath } from '../../config/pages.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { ctaVisible } from '../common/CtaButton.jsx'
import Section from '../common/Section.jsx'

// A card for each next page. A card for a switched-off page is left out.
export default function Explore() {
  const { content, mode, sections } = usePortfolio()
  const doors = content.routes[mode].filter((r) => ctaVisible({ label: r.title, to: r.to }, sections))
  return (
    <Section id="explore">
      <ul className="grid gap-grid lg:grid-cols-3">
        {doors.map((r, i) => {
          const className = 'card card-lift card-pad group relative flex h-full flex-col gap-3'
          const inner = (
            <>
              <ArrowUpRight aria-hidden="true" strokeWidth={1.7} className="nudge mb-6 size-8 self-end text-accent max-lg:absolute max-lg:right-5 max-lg:top-5 max-lg:mb-0 max-lg:size-6" />
              <span className="heading mt-auto text-h3 max-lg:pr-10">{r.title}</span>
              <span>{r.text}</span>
            </>
          )
          return (
            <li key={i}>
              {/^(https?:|mailto:)/.test(r.to) ? <a href={r.to} className={className}>{inner}</a> : <Link to={r.to.startsWith('/') ? r.to : pagePath(r.to)} className={className}>{inner}</Link>}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
