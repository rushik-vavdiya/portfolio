import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { icons } from '../common/icons.js'
import Image from '../common/Image.jsx'
import Reveal from '../common/Reveal.jsx'
import { cn } from '../../utils/cn.js'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'
import BuildLoop from './BuildLoop.jsx'
import { sceneOf } from './BuildScene.jsx'

// Wide and narrow cards take turns, so each row reads as a pair.
export default function Builds() {
  const { content } = usePortfolio()
  const { builds, projects } = content

  if (!builds.length) return null
  const { labels } = content.copy

  return (
    <Section id="builds">
      <ul className="grid gap-grid lg:grid-cols-12">
        {builds.map((item, i) => {
          const project = projects.find((p) => p.slug === item.project)
          const Icon = icons[item.icon] ?? icons.layers
          return (
            <Reveal as="li" key={i} delay={(i % 2) * 100} className={cn('min-w-0', [0, 3].includes(i % 4) ? 'lg:col-span-7' : 'lg:col-span-5')}>
              <article className="card card-lift group flex h-full flex-col overflow-hidden shadow-soft">
                {/* An uploaded picture if there is one, otherwise the item's animated drawing. */}
                <div aria-hidden="true" className="loop-field zoom aspect-[56/34] overflow-hidden border-b border-line lg:aspect-auto lg:h-[21rem]">
                  {item.image
                    ? <Image src={item.image} alt="" width={1440} height={900} sizes="(min-width: 1700px) 930px, (min-width: 1024px) 56vw, 100vw" className="size-full object-cover object-top" />
                    : <BuildLoop name={sceneOf(item, i)} />}
                </div>
                <div className="flex flex-1 flex-col px-4 pb-3 pt-6 sm:px-6 sm:pt-7">
                  <div className="flex items-center gap-4">
                    <span className="icon-tile" aria-hidden="true"><Icon className="size-5" /></span>
                    <Subheading className="heading text-h3">{item.title}</Subheading>
                  </div>
                  <p className="mt-4">{item.text}</p>
                  <ul className="mb-6 mt-6 grid gap-x-6 gap-y-2.5 border-t border-line pt-6 text-[0.9375rem] leading-snug text-ink sm:grid-cols-2">
                    {item.points.map((point) => <li key={point} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />{point}</li>)}
                  </ul>
                  {project && (
                    <div className="mt-auto border-t border-line pt-2">
                      <Link to={`/projects/${project.slug}`} className="link w-full justify-between text-accent">
                        {labels.seeIn} {project.name}<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
