import { usePortfolio } from '../../hooks/usePortfolio.js'
import { Container } from '../common/Section.jsx'

// The kinds of work done, as one quiet band under the opening.
export default function Ribbon() {
  const { content } = usePortfolio()
  return (
    <section id="ribbon" aria-label={content.copy.labels.ribbon} className="border-b border-line bg-card">
      <Container>
        <ul className="flex flex-wrap justify-center gap-2 py-6">
          {content.ribbon.map((item, i) => <li key={i} className="chip">{item}</li>)}
        </ul>
      </Container>
    </section>
  )
}
