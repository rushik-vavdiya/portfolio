import { MapPin } from 'lucide-react'
import { Suspense } from 'react'
import { cn } from '../../utils/cn.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Availability from '../common/Availability.jsx'
import CtaButton from '../common/CtaButton.jsx'
import Deep from '../common/Deep.jsx'
import RiseText from '../common/RiseText.jsx'
import { Container } from '../common/Section.jsx'
import SocialLinks from '../common/SocialLinks.jsx'
import { Hoop, LaunchVisual, StudioVisual } from './heroVisuals.js'
import Portrait from './Portrait.jsx'

export default function Hero() {
  const { config, content, mode } = usePortfolio()
  const { name, location, photo } = config.personalInformation
  const headline = config.heroHeadline[mode]
  const cta = config.cta[mode]
  const text = content.copy.hero
  const visual = config.heroVisual[mode]
  const portrait = visual !== 'studio' && visual !== 'launch'
  const words = headline.text.trim().split(/\s+/).length
  // Figures that can be checked against the projects. Without any, the layers of the work take their place.
  const facts = content.numbers.length
    ? content.numbers.map((n) => ({ value: n.value, label: n.label }))
    : text.layers

  return (
    <Deep as="section" id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_70%)]" />
      <Container key={mode} className="relative grid grid-cols-1 items-center gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-20">
        <div className="relative z-10 lg:col-span-5">
          <div className="enter inline-flex rounded-full border border-line bg-card px-4 py-1.5">
            <Availability />
          </div>
          <h1 id="hero-title" className="heading mt-6 text-[clamp(2.5rem,1.7rem+2.4vw,3.875rem)] leading-[1.05] tracking-tight">
            <RiseText text={headline.text} />{' '}
            <em className="not-italic text-accent"><RiseText text={headline.emphasis} from={words} /></em>
          </h1>
          <p className="enter enter-lead mt-6 max-w-xl text-lead" style={{ '--n': 4 }}>{config.heroDescription[mode]}</p>
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={{ '--n': 5 }}>
            <CtaButton cta={cta.primary} variant="accent" size="lg" />
            <CtaButton cta={cta.secondary} variant="secondary" size="lg" />
          </div>
          <div className="enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm" style={{ '--n': 6 }}>
            <p>{text.greeting[mode]} <span className="font-semibold text-ink">{name}</span></p>
            {location && <p className="flex items-center gap-2"><MapPin className="size-4 text-accent" aria-hidden="true" />{location}</p>}
            <SocialLinks />
          </div>
        </div>
        <div className={cn('min-w-0 lg:col-span-7', portrait && photo && '-mb-16 lg:-mb-20 lg:-mt-20 lg:self-end')}>
          <Suspense fallback={null}>
            {visual === 'studio' && <StudioVisual />}
            {visual === 'launch' && <LaunchVisual />}
            {portrait && (photo ? <Portrait key={photo} photo={photo} alt={`${content.copy.accessibility.portrait} ${name}`} /> : <Hoop />)}
          </Suspense>
        </div>
      </Container>

      {facts.length > 0 && (
        <div className="relative border-t border-line">
          <Container>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7 py-8 max-sm:my-6 max-sm:gap-px max-sm:overflow-hidden max-sm:rounded-2xl max-sm:border max-sm:border-line max-sm:bg-line max-sm:py-0 lg:grid-cols-4">
              {facts.map((fact, i) => (
                <div key={i} className="flex flex-col max-sm:items-center max-sm:bg-[var(--deep)] max-sm:px-3 max-sm:py-4 max-sm:text-center max-sm:odd:last:col-span-2 lg:border-l lg:border-line lg:pl-6 lg:first:border-0 lg:first:pl-0">
                  <dt className="order-2 mt-1 text-sm">{fact.label}</dt>
                  <dd className="heading order-1 text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] leading-tight tabular-nums">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      )}
    </Deep>
  )
}
