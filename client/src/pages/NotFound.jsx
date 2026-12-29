import Button from '../components/common/Button.jsx'
import Deep from '../components/common/Deep.jsx'
import RiseText from '../components/common/RiseText.jsx'
import { Container } from '../components/common/Section.jsx'
import { usePortfolio } from '../hooks/usePortfolio.js'

export default function NotFound() {
  const t = usePortfolio().content.copy.notFound
  return (
    <Deep className="relative overflow-hidden">
      <Container className="flex min-h-[70vh] flex-col items-start justify-center py-20">
        <p className="eyebrow enter">{t.code}</p>
        <h1 className="heading mt-4 text-display"><RiseText text={t.title} /></h1>
        <p className="enter mt-6 max-w-md text-lead" style={{ '--n': 3 }}>{t.text}</p>
        <Button to="/" variant="accent" size="lg" className="mt-9">{t.action}</Button>
      </Container>
      <div aria-hidden="true" className="stitch sew-x absolute inset-x-0 bottom-3" />
    </Deep>
  )
}
