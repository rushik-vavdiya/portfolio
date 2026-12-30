import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import BrandIcon from '../common/BrandIcon.jsx'
import Button from '../common/Button.jsx'
import DeviceStage from '../common/DeviceStage.jsx'
import Tags from '../common/Tags.jsx'

// On wide screens the screens and the story sit side by side, swapping sides from one project to the next,
// with the problem and features underneath. On phones the story stays folded until asked for.
// No fade-in here: the screenshots have to show as soon as the page does.
export default function ProjectCard({ project, priority, number }) {
  const { labels } = usePortfolio().content.copy
  const caseStudy = `/projects/${project.slug}`
  const [open, setOpen] = useState(false)
  const detailsId = useId()
  return (
    <article className="card group overflow-hidden shadow-soft lg:grid lg:grid-cols-12">
      <Link to={caseStudy} tabIndex={-1} aria-hidden="true" className={cn('block lg:col-span-7 lg:self-center lg:p-5', number % 2 === 0 && 'lg:order-2')}>
        <DeviceStage project={project} priority={priority} sizes="(min-width: 1700px) 700px, (min-width: 1024px) 44vw, 80vw" className="lg:rounded-xl" />
      </Link>
      <div className="flex min-w-0 flex-col items-start justify-center p-5 sm:p-9 lg:col-span-5 lg:p-8 xl:p-10">
        <p className="eyebrow"><span className="tabular-nums">{String(number).padStart(2, '0')}</span> · {project.category}</p>
        <h2 className="heading mt-2 text-[clamp(2rem,1.5rem+1.4vw,2.75rem)] leading-tight"><Link to={caseStudy} className="transition-colors duration-200 hover:text-accent">{project.name}</Link></h2>
        <p className="mt-3 max-w-xl text-lead">{project.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-2.5 max-sm:self-stretch lg:order-last">
          <Button to={caseStudy} variant="accent" icon={ArrowRight}>{labels.caseStudy}<span className="sr-only">: {project.name}</span></Button>
          {project.liveUrl && <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="secondary" icon={ArrowUpRight}>{labels.liveSite}<span className="sr-only">: {project.name}</span></Button>}
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link px-2 max-sm:justify-center"><BrandIcon name="github" />{labels.code}<span className="sr-only">: {project.name}</span></a>}
        </div>
        {project.facts.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-px self-stretch overflow-hidden rounded-xl border border-line bg-line">
            {project.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end bg-sunken px-3 py-3.5 text-center odd:last:col-span-2">
                <dt className="mt-1 text-sm leading-snug">{fact.label}</dt>
                <dd className="heading text-h3 tabular-nums">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-4 max-sm:[&_.chip]:px-2.5 max-sm:[&_.chip]:py-0.5 max-sm:[&_.chip]:text-xs"><Tags items={project.stack} /></div>
      </div>
      <div className="min-w-0 border-t border-line px-5 py-2 sm:px-9 sm:py-7 lg:order-last lg:col-span-12 lg:px-10">
        <button type="button" aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen(!open)} className="title flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 text-left sm:hidden">
          {labels.problemSolved}<ChevronDown className={cn('size-5 shrink-0 text-accent transition-transform duration-200', open && 'rotate-180')} aria-hidden="true" />
        </button>
        <div id={detailsId} className={cn('max-sm:py-2 lg:grid lg:grid-cols-12 lg:gap-12', !open && 'max-sm:hidden')}>
          <dl className="lg:col-span-5">
            <dt className="title max-sm:sr-only">{labels.problemSolved}</dt>
            <dd className="mt-1.5">{project.problem}</dd>
          </dl>
          <ul className="mt-5 grid content-center gap-x-6 gap-y-2 text-[0.9375rem] text-ink sm:grid-cols-2 lg:col-span-7 lg:mt-0">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2.5"><Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
