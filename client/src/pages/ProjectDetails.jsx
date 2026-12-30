import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import BrandIcon from '../components/common/BrandIcon.jsx'
import Button from '../components/common/Button.jsx'
import Deep from '../components/common/Deep.jsx'
import DeviceStage from '../components/common/DeviceStage.jsx'
import Image from '../components/common/Image.jsx'
import Reveal from '../components/common/Reveal.jsx'
import RiseText from '../components/common/RiseText.jsx'
import { Container } from '../components/common/Section.jsx'
import Tags from '../components/common/Tags.jsx'
import { pageLabel, pages } from '../config/pages.js'
import { usePortfolio } from '../hooks/usePortfolio.js'
import NotFound from './NotFound.jsx'

function Part({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line-strong py-12 first:border-0 lg:py-16">
      <Reveal>
        <h2 id={`${id}-title`} className="heading text-h2">{title}</h2>
        <div className="mt-8">{children}</div>
      </Reveal>
    </section>
  )
}

function CaseStudy({ project, next }) {
  const { content, mode, sections } = usePortfolio()
  const { labels, caseStudy: t, navigation } = content.copy
  const label = (id) => pageLabel(pages.find((p) => p.id === id), mode, navigation)
  const shots = project.screenshots.filter((s) => s.src)
  const jumps = [
    ['overview', t.overview, project.overview || project.problem || project.solution],
    ['architecture', t.architecture, project.architecture.length],
    ['decisions', t.challenges, project.challenges.length],
    ['screens', t.screenshots, shots.length],
    ['process', t.process, project.process.length],
    ['quality', t.verification, project.verification.length || project.limits.length],
  ].filter(([, , show]) => show)

  return (
    <article>
      <Deep className="opening relative overflow-hidden">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,#000,transparent_75%)]" />
        <Container className="relative pb-12 pt-6 sm:pt-10 lg:pb-16">
          <nav aria-label={content.copy.accessibility.breadcrumb}>
            <ol className="flex flex-wrap items-center gap-x-2 text-sm">
              <li><Link to="/" className="link">{label('home')}</Link></li>
              {sections.includes('projects') && (
                <>
                  <li aria-hidden="true" className="text-faint">/</li>
                  <li><Link to="/projects" className="link">{label('projects')}</Link></li>
                </>
              )}
              <li aria-hidden="true" className="text-faint">/</li>
              <li aria-current="page" className="text-faint">{project.name}</li>
            </ol>
          </nav>
          <div className="mt-8 grid items-center gap-10 lg:mt-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="eyebrow enter">{project.category}</p>
              <h1 className="heading mt-3 text-h1"><RiseText text={project.name} /></h1>
              <p className="enter mt-5 max-w-2xl text-lead" style={{ '--n': 3 }}>{project.summary}</p>
              <div className="enter mt-7 flex flex-wrap gap-3" style={{ '--n': 4 }}>
                {project.liveUrl && <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="accent" icon={ArrowUpRight}>{labels.liveSite}</Button>}
                {project.githubUrl && <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="secondary"><BrandIcon name="github" />{labels.code}</Button>}
                {!project.liveUrl && !project.githubUrl && <p className="text-sm text-faint">{t.noLinks}</p>}
              </div>
            </div>
            <div className="enter min-w-0 lg:col-span-7" style={{ '--n': 5 }}>
              <DeviceStage project={project} priority sizes="(min-width: 1700px) 730px, (min-width: 1024px) 46vw, 80vw" className="rounded-2xl" />
            </div>
          </div>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
            {[[t.role, project.role], [t.status, project.status]].filter(([, text]) => text).map(([name, text]) => (
              <div key={name} className="bg-card p-5">
                <dt className="text-sm text-faint">{name}</dt>
                <dd className="mt-1.5 font-semibold text-ink">{text}</dd>
              </div>
            ))}
            {project.facts.map((fact, i) => (
              <div key={i} className="flex flex-col bg-card p-5">
                <dt className="order-2 mt-1 text-sm">{fact.label}</dt>
                <dd className="heading order-1 text-h2 tabular-nums">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {project.stack.length > 0 && <div className="mt-6"><Tags items={project.stack} label={t.stack} /></div>}
        </Container>
      </Deep>

      {jumps.length > 1 && (
        <nav aria-label={project.name} className="sticky top-(--header-height) z-30 border-b border-line bg-paper">
          <Container>
            <ul className="flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] max-lg:pr-10 max-lg:[mask-image:linear-gradient(90deg,#000_85%,transparent)]">
              {jumps.map(([id, title]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-ink hover:bg-accent-soft hover:text-accent">{title}</a></li>)}
            </ul>
          </Container>
        </nav>
      )}

      <Container className="pb-section">
        {(project.overview || project.problem || project.solution) && (
          <Part id="overview" title={t.overview}>
            {project.overview && <p className="max-w-4xl text-lead text-ink">{project.overview}</p>}
            <div className="mt-8 grid gap-grid md:grid-cols-2">
              {[[t.problem, project.problem], [t.solution, project.solution]].filter(([, text]) => text).map(([title, text], i) => (
                <div key={title} className={`card card-pad shadow-soft ${i === 1 ? 'bg-accent-soft' : ''}`}>
                  <h3 className="heading text-h3">{title}</h3>
                  <p className="mt-3">{text}</p>
                </div>
              ))}
            </div>
            {project.features.length > 0 && (
              <>
                <h3 className="title mt-10">{t.features}</h3>
                <ul className="mt-4 grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
                  {project.features.map((f) => <li key={f} className="flex gap-3 rounded-xl border border-line-strong p-4 font-medium text-ink"><Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />{f}</li>)}
                </ul>
              </>
            )}
          </Part>
        )}
        {project.architecture.length > 0 && (
          <Part id="architecture" title={t.architecture}>
            <ol className="grid gap-grid md:grid-cols-3">
              {project.architecture.map((node, i) => (
                <li key={i} className="card card-pad relative shadow-soft">
                  <span className="icon-tile heading text-lg" aria-hidden="true">{i + 1}</span>
                  <h3 className="title mt-4">{node.layer}</h3>
                  <p className="mt-2">{node.detail}</p>
                </li>
              ))}
            </ol>
          </Part>
        )}
        {project.challenges.length > 0 && (
          <Part id="decisions" title={t.challenges}>
            <dl className="grid gap-grid lg:grid-cols-2">
              {project.challenges.map((c, i) => (
                <div key={i} className="card card-pad flex flex-col shadow-soft">
                  <dt className="title flex gap-4"><span aria-hidden="true" className="heading shrink-0 text-h3 leading-none text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>{c.question}</dt>
                  {c.answer && <dd className="mt-4">{c.answer}</dd>}
                  {c.tradeoff && <dd className="mt-auto pt-4"><p className="rounded-lg bg-sunken p-4 text-[0.9375rem]"><span className="font-semibold text-ink">{labels.tradeoff}: </span>{c.tradeoff}</p></dd>}
                </div>
              ))}
            </dl>
          </Part>
        )}
        {shots.length > 0 && (
          <Part id="screens" title={t.screenshots}>
            <div className="grid gap-x-grid gap-y-8 md:grid-cols-2">
              {shots.map((shot, i) => {
                const full = i === 0 && shots.length % 2 === 1
                return (
                  <figure key={i} className={full ? 'md:col-span-2' : undefined}>
                    <a href={shot.src} target="_blank" rel="noreferrer" className="zoom block overflow-hidden rounded-xl border border-line-strong shadow-soft"><Image src={shot.src} alt={shot.alt || `${content.copy.accessibility.screenshot} ${project.name}`} width={1440} height={900} sizes={full ? '(min-width: 1700px) 1600px, 100vw' : '(min-width: 1700px) 790px, (min-width: 768px) 50vw, 100vw'} className="aspect-[16/10] w-full object-cover object-top" /></a>
                    {shot.alt && <figcaption className="mt-3 text-sm text-faint">{shot.alt}</figcaption>}
                  </figure>
                )
              })}
            </div>
          </Part>
        )}
        {project.process.length > 0 && (
          <Part id="process" title={t.process}>
            <ol className="grid gap-grid sm:grid-cols-2 lg:grid-cols-5">
              {project.process.map((step, i) => (
                <li key={i} className="border-t-2 border-accent pt-4">
                  <span className="text-sm font-semibold text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-2 font-medium text-ink">{step}</p>
                </li>
              ))}
            </ol>
          </Part>
        )}
        {project.results.length > 0 && (
          <Part id="results" title={t.results}>
            <ul className="space-y-2">{project.results.map((r, i) => <li key={i}>{r}</li>)}</ul>
          </Part>
        )}
        {(project.verification.length > 0 || project.limits.length > 0) && (
          <div id="quality" className="scroll-mt-16 grid gap-grid border-t border-line-strong py-12 lg:grid-cols-2 lg:py-16">
            {[[t.verification, project.verification], [t.limits, project.limits]].map(([title, items]) => items.length > 0 && (
              <Reveal key={title} className="card card-pad shadow-soft">
                <h2 className="heading text-h3">{title}</h2>
                <ul className="mt-5 space-y-3">{items.map((item, i) => <li key={i} className="flex items-baseline gap-4"><span aria-hidden="true" className="stitch w-5 shrink-0 -translate-y-1" /><span className="text-ink">{item}</span></li>)}</ul>
              </Reveal>
            ))}
          </div>
        )}
      </Container>

      {next && (
        <Link to={`/projects/${next.slug}`} className="fill group block border-t border-line-strong bg-sunken">
          <Container className="grid items-center gap-6 py-12 sm:py-16 md:grid-cols-[1fr_minmax(0,22rem)]">
            <span>
              <span className="eyebrow block">{t.next}</span>
              <span className="heading mt-2 flex items-center gap-4 text-h1">{next.name}<ArrowRight className="size-8 shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-3 sm:size-12" strokeWidth={1.3} aria-hidden="true" /></span>
            </span>
            {next.image && <span className="zoom block overflow-hidden rounded-xl border border-line-strong shadow-lift"><Image src={next.image} alt="" width={1440} height={900} sizes="(min-width: 768px) 352px, 100vw" className="aspect-[16/10] w-full object-cover object-top" /></span>}
          </Container>
        </Link>
      )}
    </article>
  )
}

export default function ProjectDetails() {
  const { slug } = useParams()
  const { content } = usePortfolio()
  const index = content.projects.findIndex((p) => p.slug === slug)
  if (index === -1) return <NotFound />
  const next = content.projects.length > 1 ? content.projects[(index + 1) % content.projects.length] : null
  return <CaseStudy key={slug} project={content.projects[index]} next={next} />
}
