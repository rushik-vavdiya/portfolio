import { ArrowRight, Check, Plus } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import BuildLink from '../components/common/ProjectLink.jsx'
import Button from '../components/common/Button.jsx'
import Deep from '../components/common/Deep.jsx'
import { icons } from '../components/common/icons.js'
import ProjectVisual from '../components/common/ProjectVisual.jsx'
import Reveal from '../components/common/Reveal.jsx'
import RiseText from '../components/common/RiseText.jsx'
import { Container } from '../components/common/Section.jsx'
import Tags from '../components/common/Tags.jsx'
import ServiceScene from '../components/sections/ServiceScene.jsx'
import { pageLabel, pages } from '../config/pages.js'
import { usePortfolio } from '../hooks/usePortfolio.js'
import '../services/serviceDetails.js'
import { cn } from '../utils/cn.js'
import { servicePath } from '../utils/services.js'
import NotFound from './NotFound.jsx'

const Heading = ({ id, children, className }) => <h2 id={id} className={cn('heading text-h2', className)}>{children}</h2>

function Service({ service, index }) {
  const { content, mode, sections } = usePortfolio()
  const { labels, servicePage: t, navigation, planner, accessibility } = content.copy
  const label = (id) => pageLabel(pages.find((p) => p.id === id), mode, navigation)
  const project = content.projects.find((p) => p.slug === service.project)
  // The rest of its group first, then whatever follows in the list.
  const others = content.services.filter((s) => s !== service)
  const related = [...others.filter((s) => s.group === service.group), ...others.filter((s) => s.group !== service.group)].slice(0, 3)

  return (
    <article>
      <Deep className="opening relative overflow-hidden">
        <Container className="pb-16 pt-6 sm:pb-24 sm:pt-10">
          <nav aria-label={accessibility.breadcrumb}>
            <ol className="flex flex-wrap items-center gap-x-2 text-sm">
              <li><Link to="/" className="link">{label('home')}</Link></li>
              <li aria-hidden="true" className="text-faint">/</li>
              <li><Link to="/services" className="link">{label('services')}</Link></li>
              <li aria-hidden="true" className="text-faint">/</li>
              <li aria-current="page" className="text-faint">{service.name}</li>
            </ol>
          </nav>
          <div className="mt-8 grid items-center gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h1>
                <span className="eyebrow enter block">{service.name}</span>
                <span className="heading mt-4 block text-[clamp(2.375rem,1.6rem+3vw,4.25rem)] leading-[1.04] tracking-tight"><RiseText text={service.headline || service.name} /></span>
              </h1>
              <p className="enter mt-7 max-w-xl text-lead" style={{ '--n': 3 }}>{service.description}</p>
              <div className="enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ '--n': 4 }}>
                {sections.includes('contact') && (
                  <Button to="/contact" state={{ subject: `${service.name} ${labels.inquirySuffix}`, message: `${planner.greeting}\n\n${labels.serviceNeeded}: ${service.name}\n` }} variant="accent" size="lg" icon={ArrowRight}>{labels.discussService}</Button>
                )}
                {project && <BuildLink slug={project.slug} label={labels.seeIn} />}
              </div>
            </div>
            <div className="enter lg:col-span-6" style={{ '--n': 5 }}>
              <div className="card aspect-[16/10] overflow-hidden shadow-lift"><ServiceScene name={service.scene} index={index} solo /></div>
            </div>
          </div>
        </Container>
        <div aria-hidden="true" className="stitch sew-x absolute inset-x-0 bottom-3" />
      </Deep>

      {service.signs.length > 0 && (
        <section aria-labelledby="signs">
          <Container className="grid gap-10 py-section lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <Heading id="signs">{t.signs}</Heading>
              {service.idealFor && <p className="mt-6 border-l-2 border-accent pl-5"><span className="block text-sm text-accent">{labels.idealFor}</span><span className="text-ink">{service.idealFor}</span></p>}
            </Reveal>
            <ul className="lg:col-span-8">
              {service.signs.map((sign, i) => (
                <Reveal as="li" key={i} delay={i * 90} className="heading border-t border-line-strong py-7 text-[clamp(1.375rem,1.15rem+1vw,2rem)] leading-snug first:border-0 first:pt-0 lg:py-9">{sign}</Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {service.features.length > 0 && (
        <section aria-labelledby="features" className="bg-sunken">
          <Container className="py-section">
            <Reveal><Heading id="features">{t.features}</Heading></Reveal>
            <ul className="mt-10 grid gap-grid sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
              {service.features.map((item, i) => {
                const inner = (
                  <>
                    <Check className="size-6 text-accent" strokeWidth={1.8} aria-hidden="true" />
                    <h3 className={cn('heading mt-auto pt-10', i === 0 ? 'text-h2' : 'text-h3')}>{item.title}</h3>
                    <p className={cn('mt-3', i === 0 && 'max-w-lg text-lead')}>{item.text}</p>
                  </>
                )
                const box = 'card-pad flex h-full flex-col rounded-2xl'
                return (
                  <Reveal as="li" key={i} delay={(i % 3) * 80} className={cn(i === 0 && 'sm:col-span-2')}>
                    {i === 0 ? <Deep className={box}>{inner}</Deep> : <div className={cn(box, 'border border-line bg-card')}>{inner}</div>}
                  </Reveal>
                )
              })}
            </ul>
            {service.technologies.length > 0 && <div className="mt-10 flex flex-wrap items-center gap-4"><span className="text-sm font-semibold text-ink">{t.tools}</span><Tags items={service.technologies} /></div>}
          </Container>
        </section>
      )}

      {service.steps.length > 0 && (
        <section aria-labelledby="steps">
          <Container className="py-section">
            <Reveal className="grid gap-5 lg:grid-cols-12 lg:items-end">
              <Heading id="steps" className="lg:col-span-7">{t.steps}</Heading>
              {t.stepsText && <p className="text-lead lg:col-span-5">{t.stepsText}</p>}
            </Reveal>
            <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {service.steps.map((step, i) => (
                <Reveal as="li" key={i} delay={(i % 4) * 130}>
                  <div aria-hidden="true" className="flex items-center">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-accent font-display text-xl text-accent">{i + 1}</span>
                    <span className={cn('stitch sewn mx-3 flex-1', i === service.steps.length - 1 && 'lg:invisible')} />
                  </div>
                  <h3 className="title mt-6 pr-6">{step.title}</h3>
                  <p className="mt-2 pr-8">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>
      )}

      {(project || service.proof) && (
        <Deep as="section" aria-labelledby="proof">
          <Container className="py-section">
            {project ? (
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <Reveal className="reveal-open lg:col-span-7">
                  <Link to={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className="zoom block overflow-hidden rounded-2xl border border-line"><ProjectVisual project={project} sizes="(min-width: 1280px) 720px, 100vw" /></Link>
                </Reveal>
                <Reveal delay={100} className="lg:col-span-5">
                  <p className="eyebrow">{t.project}</p>
                  <Heading id="proof" className="mt-3">{project.name}</Heading>
                  <p className="mt-5 text-lead">{project.summary}</p>
                  <Button to={`/projects/${project.slug}`} variant="accent" icon={ArrowRight} className="mt-8">{labels.caseStudy}</Button>
                </Reveal>
              </div>
            ) : (
              <Reveal className="max-w-4xl">
                <h2 id="proof" className="eyebrow">{t.proof}</h2>
                <p className="heading mt-5 text-[clamp(1.625rem,1.2rem+1.8vw,2.75rem)] leading-tight">{service.proof}</p>
              </Reveal>
            )}
          </Container>
        </Deep>
      )}

      {(service.prepare.length > 0 || service.faq.length > 0) && (
        <section>
          <Container className="grid gap-16 py-section lg:grid-cols-12 lg:gap-14">
            {service.faq.length > 0 && (
              <Reveal className="lg:col-span-7">
                <Heading>{t.faq}</Heading>
                <div className="mt-8 border-t border-line-strong">
                  {service.faq.map((item, i) => (
                    <details key={i} open={i === 0} className="group border-b border-line-strong">
                      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink hover:text-accent [&::-webkit-details-marker]:hidden">{item.q}<Plus className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden="true" /></summary>
                      <p className="max-w-2xl pb-7">{item.a}</p>
                    </details>
                  ))}
                </div>
              </Reveal>
            )}
            {service.prepare.length > 0 && (
              <Reveal delay={100} className="lg:col-span-5">
                <div className="notepaper card-pad rounded-b-2xl border-x border-b border-x-line border-b-line shadow-soft">
                  <h2 className="heading text-h3">{t.prepare}</h2>
                  <ul className="mt-6">
                    {service.prepare.map((item, i) => <li key={i} className="flex gap-4 border-t border-line-strong py-4 text-ink"><span aria-hidden="true" className="mt-1 size-4 shrink-0 rounded border-2 border-accent" />{item}</li>)}
                  </ul>
                  {t.prepareText && <p className="mt-3 text-sm">{t.prepareText}</p>}
                </div>
              </Reveal>
            )}
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="bg-sunken">
          <Container className="py-section">
            <h2 id="related" className="heading text-h3">{t.related}</h2>
            <ul className="mt-8 grid gap-grid md:grid-cols-3">
              {related.map((s) => {
                const Icon = icons[s.icon] ?? icons.code
                return (
                  <li key={s.slug}>
                    <Link to={servicePath(s)} className="fill group flex h-full flex-col rounded-2xl border border-line-strong bg-card p-7">
                      <Icon className="size-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                      <span className="heading mt-8 text-h3">{s.name}</span>
                      <span className="mt-2 flex-1">{s.tagline || s.description}</span>
                      <ArrowRight className="mt-6 size-5 text-ink" aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Container>
        </section>
      )}
    </article>
  )
}

export default function ServicePage() {
  const { slug } = useParams()
  const { content, sections } = usePortfolio()
  const index = content.services.findIndex((s) => s.slug === slug)
  if (index === -1 || !sections.includes('services')) return <NotFound />
  return <Service key={slug} service={content.services[index]} index={index} />
}
