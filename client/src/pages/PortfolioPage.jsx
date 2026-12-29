import LazySection from '../components/sections/LazySection.jsx'
import { sectionRegistry } from '../components/sections/registry.js'
import { pageLabel, pages, pageSections } from '../config/pages.js'
import { PageContext } from '../context/page-context.js'
import { usePortfolio } from '../hooks/usePortfolio.js'
import NotFound from './NotFound.jsx'

// Sections that render nothing while their list is empty.
const EMPTY_WHEN = {
  education: (c) => c.education,
  testimonials: (c) => c.testimonials,
  builds: (c) => c.builds,
  showcase: (c) => c.projects,
  faq: (c, mode) => c.faq[mode],
  ribbon: (c) => c.ribbon,
  changes: (c) => c.changes,
  explore: (c, mode) => c.routes[mode],
  strengths: (c, mode) => c.strengths[mode].items,
  fit: (c, mode) => [...c.fit[mode].yes, ...c.fit[mode].no],
  flow: (c) => c.requestFlow,
  integrations: (c) => c.integrations,
  quality: (c) => c.quality,
  tracks: (c) => c.tracks,
  start: (c, mode) => c.firstWeeks[mode],
  proof: (c, mode) => c.proof[mode],
  evaluate: (c, mode) => c.evaluate[mode],
  gallery: (c) => c.projects.flatMap((p) => p.screenshots),
  problems: (c) => c.projects.flatMap((p) => p.challenges.filter((x) => x.question && x.answer)),
  compare: (c) => c.projects,
  needs: (c) => c.clientNeeds,
  handover: (c) => c.handover,
  starters: (c, mode) => c.starters[mode],
  next: (c, mode) => c.nextSteps[mode],
}

export default function PortfolioPage({ pageId }) {
  const { content, brand, mode, sections } = usePortfolio()
  const page = pages.find((p) => p.id === pageId)
  const isHome = pageId === 'home'
  const visible = sections.filter((id) => pageSections(page).includes(id) && sectionRegistry[id] && (!EMPTY_WHEN[id] || EMPTY_WHEN[id](content, mode).length))
  const label = pageLabel(page, mode, content.copy.navigation)
  const { name } = brand

  if (!isHome && !sections.includes(page.main)) return <NotFound />

  const hasHeading = isHome ? visible.includes('hero') : visible.length > 0
  return (
    <>
      {!hasHeading && <h1 className="sr-only">{isHome ? name : label}</h1>}
      {visible.map((id, i) => (
        // The first section of an inner page provides that page's h1.
        <PageContext.Provider key={id} value={{ isHome, isTitle: !isHome && i === 0, shaded: i % 2 === 1, defer: i > 1 }}>
          <LazySection id={id} eager={i < 2} />
        </PageContext.Provider>
      ))}
    </>
  )
}
