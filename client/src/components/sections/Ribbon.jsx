import { usePortfolio } from '../../hooks/usePortfolio.js'
import { Container } from '../common/Section.jsx'

// The kinds of work done, as one quiet band under the opening.
export default function Ribbon() {
  const { content } = usePortfolio()
  return (
    <section id="ribbon" aria-label={content.copy.labels.ribbon} className="border-b border-line bg-card">
      <Container>
        {/* On phones: two rows that swipe sideways, fading out at the edges, so no label wraps. */}
        <ul className="flex flex-wrap justify-center gap-2 py-6 max-sm:-mx-[var(--gutter)] max-sm:grid max-sm:grid-flow-col max-sm:grid-rows-2 max-sm:justify-start max-sm:overflow-x-auto max-sm:px-[var(--gutter)] max-sm:[mask-image:linear-gradient(to_right,transparent,#000_var(--gutter),#000_calc(100%-2.5rem),transparent)] max-sm:[scrollbar-width:none]">
          {content.ribbon.map((item, i) => <li key={i} className="chip max-sm:justify-center max-sm:whitespace-nowrap">{item}</li>)}
        </ul>
      </Container>
    </section>
  )
}
