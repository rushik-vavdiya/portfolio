import { usePortfolio } from '../../hooks/usePortfolio.js'
import Deep from '../common/Deep.jsx'
import { Container } from '../common/Section.jsx'

// The kinds of work done. It shares the opening's colour and fades into the page below.
export default function Ribbon() {
  const { content } = usePortfolio()
  return (
    <Deep as="section" id="ribbon" aria-label={content.copy.labels.ribbon} className="ribbon-join">
      <Container>
        {/* On phones: an even two-column grid, so every item is on screen. An odd last one takes the full row. */}
        <ul className="flex flex-wrap justify-center gap-2 pb-12 pt-2 max-sm:grid max-sm:grid-cols-2">
          {content.ribbon.map((item, i) => <li key={i} className="chip max-sm:min-h-11 max-sm:justify-center max-sm:rounded-lg max-sm:px-2 max-sm:text-center max-sm:leading-tight max-sm:odd:last:col-span-2">{item}</li>)}
        </ul>
      </Container>
    </Deep>
  )
}
