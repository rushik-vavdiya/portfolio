import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import BrandIcon from '../common/BrandIcon.jsx'
import Button from '../common/Button.jsx'
import DeviceStage from '../common/DeviceStage.jsx'
import Reveal from '../common/Reveal.jsx'
import Tags from '../common/Tags.jsx'

// A full-width exhibit: the screens first, then the story, the features and the numbers.
export default function ProjectCard({ project, priority, number }) {
  const { labels } = usePortfolio().content.copy
  const caseStudy = `/projects/${project.slug}`
  return (
    <Reveal as="article" className="card group overflow-hidden shadow-soft">
      <Link to={caseStudy} tabIndex={-1} aria-hidden="true" className="block">
        <DeviceStage project={project} priority={priority} wide sizes="(min-width: 1700px) 1090px, (min-width: 1024px) 68vw, 80vw" />
      </Link>
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-12">
        <div className="flex min-w-0 flex-col items-start lg:col-span-5">
          <p className="eyebrow"><span className="tabular-nums">{String(number).padStart(2, '0')}</span> · {project.category}</p>
          <h2 className="heading mt-2 text-[clamp(2rem,1.5rem+2vw,3.25rem)] leading-tight"><Link to={caseStudy} className="transition-colors duration-200 hover:text-accent">{project.name}</Link></h2>
          <p className="mt-3 max-w-xl text-lead">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button to={caseStudy} variant="accent" icon={ArrowRight}>{labels.caseStudy}<span className="sr-only">: {project.name}</span></Button>
            {project.liveUrl && <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="secondary" icon={ArrowUpRight}>{labels.liveSite}<span className="sr-only">: {project.name}</span></Button>}
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link px-2"><BrandIcon name="github" />{labels.code}<span className="sr-only">: {project.name}</span></a>}
          </div>
        </div>
        <div className="min-w-0 lg:col-span-4">
          <dl>
            <dt className="title">{labels.problemSolved}</dt>
            <dd className="mt-1.5">{project.problem}</dd>
          </dl>
          <ul className="mt-5 space-y-2 text-[0.9375rem] text-ink">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2.5"><Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />{feature}</li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-3 lg:border-l lg:border-line lg:pl-8">
          {project.facts.length > 0 && (
            <dl className="mb-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-1">
              {project.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm leading-snug">{fact.label}</dt>
                  <dd className="heading text-h3 tabular-nums">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <Tags items={project.stack} />
        </div>
      </div>
    </Reveal>
  )
}
