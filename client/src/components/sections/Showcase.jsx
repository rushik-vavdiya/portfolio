import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import Button from '../common/Button.jsx'
import Image from '../common/Image.jsx'
import ProjectVisual from '../common/ProjectVisual.jsx'
import Section from '../common/Section.jsx'
import Tags from '../common/Tags.jsx'
import Subheading from '../common/Subheading.jsx'

// A window with one real screen in it.
const Screen = ({ className, children }) => (
  <div className={cn('absolute overflow-hidden rounded-lg bg-white shadow-lift ring-1 ring-black/10', className)}>
    <div className="flex h-5 items-center gap-1.5 bg-[#f1f3f7] px-2.5">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-[#c3cad7]" />)}</div>
    {children}
  </div>
)

// Two layered screens on the project's own colour. With one picture, that screen takes the whole stage.
function Stage({ project, sizes, className }) {
  const second = project.image && project.screenshots.find((shot) => shot.src)
  return (
    <Link to={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" data-tint={project.visual} className={cn('stage relative block overflow-hidden', className)}>
      {second && <Screen className="stage-back right-[5%] top-[8%] w-[62%]"><Image src={second.src} alt="" sizes={sizes} loading="eager" width={1440} height={900} className="aspect-[16/10] w-full object-cover object-top" /></Screen>}
      <Screen className={cn('stage-front', second ? 'left-[5%] top-[34%] w-[74%]' : 'left-[8%] top-[12%] w-[84%]')}><ProjectVisual project={project} sizes={sizes} eager /></Screen>
    </Link>
  )
}

const Links = ({ project, labels }) => (
  <div className="mt-auto flex flex-wrap gap-3 pt-7 max-sm:flex-col max-sm:gap-2.5 max-sm:pt-6">
    <Button to={`/projects/${project.slug}`} variant="accent" icon={ArrowRight}>{labels.caseStudy}<span className="sr-only">: {project.name}</span></Button>
    {project.liveUrl && <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="secondary" icon={ArrowUpRight}>{labels.liveSite}<span className="sr-only">: {project.name}</span></Button>}
  </div>
)

const Facts = ({ items }) => items?.length > 0 && (
  <dl className="mt-6 grid grid-cols-2 gap-5 border-t border-line pt-5 max-sm:mt-5 max-sm:grid-cols-1 max-sm:gap-0 max-sm:divide-y max-sm:divide-line max-sm:rounded-xl max-sm:border max-sm:bg-sunken max-sm:pt-0">
    {items.slice(0, 2).map((fact) => (
      <div key={fact.label} className="flex flex-col-reverse justify-end max-sm:flex-row-reverse max-sm:items-center max-sm:gap-3 max-sm:px-3 max-sm:py-3">
        <dt className="mt-1 text-sm leading-snug max-sm:mt-0 max-sm:flex-1">{fact.label}</dt>
        <dd className="heading text-h3 max-sm:min-w-12 max-sm:shrink-0 max-sm:text-center max-sm:text-accent">{fact.value}</dd>
      </div>
    ))}
  </dl>
)

// With an even number of projects the first two are features, so the rest always pair up beneath them.
export default function Showcase() {
  const { content, sections } = usePortfolio()
  const items = content.projects.slice(0, 4)
  const { labels } = content.copy
  if (!items.length) return null

  return (
    <Section id="showcase" wide action={sections.includes('projects') && <Button to="/projects" variant="secondary" icon={ArrowRight}>{labels.allProjects}</Button>}>
      <div className="grid gap-grid md:grid-cols-2">
        {items.map((p, i) => {
          const feature = i === 0 || (items.length % 2 === 0 && i === 1)
          return (
            <article key={p.slug} className={cn('card group flex min-w-0 flex-col overflow-hidden shadow-soft', feature && 'md:col-span-2 lg:grid lg:grid-cols-12')}>
              <Stage project={p} sizes={feature ? '(min-width: 1700px) 790px, (min-width: 1024px) 48vw, 75vw' : '(min-width: 1700px) 590px, (min-width: 768px) 36vw, 75vw'} className={feature ? 'aspect-[16/11] lg:col-span-8 lg:aspect-auto lg:min-h-[33rem]' + (i === 1 ? ' lg:order-2' : '') : 'aspect-[16/11]'} />
              <div className={cn('flex flex-1 flex-col p-5 sm:p-7', feature && 'lg:col-span-4 lg:p-9')}>
                <p className="eyebrow">{p.category}</p>
                <Subheading className={cn('heading mt-2', feature ? 'text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-tight' : 'text-h3')}>{p.name}</Subheading>
                <p className="mt-3">{p.summary}</p>
                <Facts items={p.facts} />
                <div className="mt-6 max-sm:mt-4 max-sm:[&_.chip]:px-2.5 max-sm:[&_.chip]:py-0.5 max-sm:[&_.chip]:text-xs"><Tags items={p.stack.slice(0, feature ? 6 : 4)} /></div>
                <Links project={p} labels={labels} />
              </div>
            </article>
          )
        })}
      </div>

      {content.clients.length > 0 && (
        <div className="mt-stack">
          <Subheading className="eyebrow">{labels.clients}</Subheading>
          <ul className="mt-4 flex flex-wrap items-center gap-8">
            {content.clients.map((c) => {
              const mark = c.logo ? <Image src={c.logo} alt={c.name} width={120} height={32} sizes="160px" className="h-8 w-auto" /> : <span className="font-semibold text-ink">{c.name}</span>
              return <li key={c.name}>{c.url ? <a href={c.url} target="_blank" rel="noreferrer">{mark}</a> : mark}</li>
            })}
          </ul>
        </div>
      )}
    </Section>
  )
}
