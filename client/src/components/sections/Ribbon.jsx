import { usePortfolio } from '../../hooks/usePortfolio.js'
import { Container } from '../common/Section.jsx'

// The kinds of work done, as one quiet band under the opening.
export default function Ribbon() {
  const { content } = usePortfolio()
  return (
    <section id="ribbon" aria-label={content.copy.labels.ribbon} className="border-b border-line bg-card">
      <Container>
        {/* On phones: an even two-column grid, so every item is on screen. An odd last one takes the full row. */}
        <ul className="flex flex-wrap justify-center gap-2 py-6 max-sm:grid max-sm:grid-cols-2">
          {content.ribbon.map((item, i) => <li key={i} className="chip max-sm:min-h-11 max-sm:justify-center max-sm:rounded-lg max-sm:px-2 max-sm:text-center max-sm:leading-tight max-sm:odd:last:col-span-2">{item}</li>)}
        </ul>
      </Container>
    </section>
  )
}
