import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Image from '../common/Image.jsx'
import Section from '../common/Section.jsx'

const arrow = 'press flex size-12 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink hover:border-accent hover:bg-accent hover:text-on-accent'

// A film strip of every screenshot, using the browser's own scrolling.
export default function Gallery() {
  const { content } = usePortfolio()
  const { labels } = content.copy
  const strip = useRef(null)
  const shots = content.projects.flatMap((p) => p.screenshots.filter((s) => s.src).map((s) => ({ ...s, project: p.name })))
  const move = (by) => strip.current.scrollBy({ left: by * strip.current.clientWidth * 0.7 })
  return (
    <Section
      id="gallery" deep
      action={(
        <div className="flex gap-3">
          <button type="button" className={arrow} onClick={() => move(-1)} aria-label={labels.previousScreen}><ArrowLeft className="size-5" aria-hidden="true" /></button>
          <button type="button" className={arrow} onClick={() => move(1)} aria-label={labels.nextScreen}><ArrowRight className="size-5" aria-hidden="true" /></button>
        </div>
      )}
    >
      <div ref={strip} tabIndex={0} role="region" aria-labelledby="gallery-title" className="-mx-gutter snap-x snap-proximity overflow-x-auto px-gutter pb-5 [scroll-padding-inline:var(--gutter)] [scrollbar-color:var(--accent)_transparent] [scrollbar-width:thin] motion-safe:scroll-smooth">
        <ul className="flex w-max gap-grid">
          {shots.map((shot, i) => (
            <li key={i} className="w-[min(82vw,46rem)] snap-start">
              <figure>
                <Image src={shot.src} alt={shot.alt} width={1440} height={900} sizes="(min-width: 900px) 736px, 82vw" className="aspect-[16/10] w-full rounded-xl object-cover object-top" />
                <figcaption className="mt-4 text-sm"><span className="font-semibold text-ink">{shot.project}</span>{shot.alt && <span className="block">{shot.alt}</span>}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
