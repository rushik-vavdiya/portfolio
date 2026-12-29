/**
 * Every menu item is a real page, and every section belongs to exactly one page,
 * so nothing is repeated across the site. Section order and visibility come from
 * portfolioConfig.enabledSections. A page exists only while its `main` section is enabled.
 */
export const pages = [
  { id: 'home', path: '/', label: 'Home', main: 'hero', sections: ['hero', 'ribbon', 'showcase', 'proof', 'builds', 'changes', 'process', 'explore'] },
  { id: 'about', path: '/about', label: 'About', main: 'about', sections: ['about', 'strengths', 'principles', 'fit'] },
  { id: 'skills', path: '/skills', label: 'Skills', main: 'skills', sections: ['skills', 'flow', 'matrix', 'integrations', 'quality', 'github'] },
  { id: 'experience', path: '/experience', label: 'Experience', main: 'experience', sections: ['experience', 'evaluate', 'tracks', 'start', 'looking', 'education', 'resume'] },
  { id: 'projects', path: '/projects', label: 'Projects', main: 'projects', sections: ['projects', 'gallery', 'problems', 'compare'] },
  { id: 'services', path: '/services', label: 'Services', main: 'services', sections: ['services', 'planner', 'engagements', 'needs', 'handover'] },
  { id: 'testimonials', path: '/testimonials', label: 'Testimonials', main: 'testimonials', sections: ['testimonials'] },
  { id: 'contact', path: '/contact', label: 'Contact', main: 'contact', sections: ['contact', 'starters', 'next', 'faq'] },
]

export const pagePath = (id) => pages.find((p) => p.id === id)?.path ?? '/'

export const pageSections = (page) => page.sections

export function pageLabel(page, mode, navigation) {
  return (mode === 'freelance' && navigation?.freelancePages?.[page.id]) || navigation?.pages?.[page.id] || page.label
}

export function availablePages(sections, mode, navigation) {
  return pages
    .filter((p) => p.id === 'home' || sections.includes(p.main))
    .map((p) => ({ ...p, label: pageLabel(p, mode, navigation) }))
}
