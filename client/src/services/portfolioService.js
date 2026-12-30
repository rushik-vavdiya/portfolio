/**
 * The only place that knows where content comes from.
 *
 * The files in src/config and src/data are the built-in defaults. The server stores
 * only what has been edited in the admin panel, and that is laid over the defaults,
 * so the site still works if the server cannot be reached.
 */
import { portfolioConfig } from '../config/portfolioConfig.js'
import { about } from '../data/about.js'
import { clients } from '../data/clients.js'
import { education } from '../data/education.js'
import { experience } from '../data/experience.js'
import { faq } from '../data/faq.js'
import { github } from '../data/github.js'
import { numbers } from '../data/numbers.js'
import { processSteps } from '../data/process.js'
import { projects } from '../data/projects.js'
import { copy } from '../data/copy.js'
import { builds, engagements, handover, integrations, lookingFor, now, principles, tracks } from '../data/sections.js'
import { changes, clientNeeds, firstWeeks, fit, nextSteps, planner, evaluate, proof, quality, requestFlow, ribbon, routes, starters } from '../data/more.js'
import { seo } from '../data/seo.js'
import { services } from '../data/services.js'
import { skillGroups } from '../data/skills.js'
import { strengths } from '../data/strengths.js'
import { testimonials } from '../data/testimonials.js'
import { API_BASE, apiAllow304 } from './api.js'
import { conform, sampleOf } from './shape.js'

export const defaults = {
  config: portfolioConfig,
  about, builds, clients, copy, education, engagements, experience, faq, github, handover, integrations,
  lookingFor, now, numbers, principles, processSteps, projects, seo, services, skillGroups, strengths, testimonials, tracks,
  ribbon, changes, routes, fit, requestFlow, quality, firstWeeks, evaluate, proof, planner, clientNeeds, starters, nextSteps,
}

// Shapes for lists that start out empty.
const extra = {
  builds: [...builds, { image: '' }],
  testimonials: [{ id: '', name: '', designation: '', company: '', image: '', feedback: '', project: '', isSample: false }],
  education: [{ id: '', kind: '', title: '', place: '', period: '', detail: '' }],
  clients: [{ name: '', logo: '', url: '' }],
  seo: { ...seo, projects: [{ slug: '', job: seo.pages.home.job, freelance: seo.pages.home.freelance }], services: [{ slug: '', job: seo.pages.home.job, freelance: seo.pages.home.freelance }] },
}
export const samples = Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, sampleOf(extra[key] ?? value)]))

// The long text of the service pages arrives with the first page that needs it (see serviceDetails.js).
let detailed = false
const listeners = new Set()
export const hasServiceDetails = () => detailed
export function onServiceDetails(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export function addServiceDetails(services) {
  defaults.services = services
  samples.services = sampleOf(services)
  detailed = true
  listeners.forEach((listener) => listener())
}

// Opening text shipped with earlier versions. If it was never edited, the current text takes its place.
const RETIRED = new Set([
  'I design, build and test complete products: a car rental platform that is live, a marketplace made of four apps, and an ERP covered by 96 automated tests. I currently work as a Web Developer at KG Krunch Solution.',
  'I design and build business websites, online stores and custom software. You see working previews as we go, talk directly to the developer, and own the code at the end.',
  'Software that takes the busywork out of', 'your business.',
  'Online stores, booking systems and business software, agreed in writing, shown to you as working previews and handed over with the code. You talk directly to the developer who builds it.',
  'I Build Scalable Web Applications and', 'Digital Experiences.', 'Turning Business Ideas Into Powerful', 'Digital Products.',
  'Developer in Surat building MERN applications and Shopify stores: a car rental platform, a multi-vendor marketplace and an ERP for embroidery businesses.',
  'I design and build web applications and online stores for businesses that need something dependable: clear scope, regular updates and software you can grow with.',
])
const OLD_TITLE = 'Founder, Astrix Code · Independent Full-Stack and Shopify Developer'
// Colours shipped with earlier versions. A theme that was never changed takes the current one.
const OLD_THEMES = { job: ['#143b2d', '#1d5a45', '#6fc3a1'], freelance: ['#5a2a17', '#9a3f1c', '#eb9a73'] }

const refreshText = (value, base) => (RETIRED.has(value) ? base : value)

// Keep saved order and visibility, and pick up sections added to the code later.
function mergeSections(base, saved, current) {
  if (!Array.isArray(saved)) return base
  // An older layout takes the new order and keeps what was switched on or off.
  if (!current) return base.map((d) => ({ ...d, enabled: saved.find((s) => s?.id === d.id)?.enabled ?? d.enabled }))
  const known = saved.filter((s) => base.some((d) => d.id === s?.id)).map((s) => ({ id: s.id, enabled: Boolean(s.enabled) }))
  return [...known, ...base.filter((d) => !known.some((s) => s.id === d.id))]
}

// One content item with the saved value laid over its default.
export function resolve(key, saved) {
  if (saved === undefined) return defaults[key]
  // Challenges used to be plain sentences.
  if (key === 'projects' && Array.isArray(saved)) {
    saved = saved.map((p) => (Array.isArray(p?.challenges) ? { ...p, challenges: p.challenges.map((c) => (typeof c === 'string' ? { question: c, answer: '' } : c)) } : p))
  }
  const value = conform(saved, samples[key], defaults[key])
  if (key === 'seo') {
    for (const list of ['projects', 'services']) value[list].forEach((p, i) => ['job', 'freelance'].forEach((mode) => { p[mode].index = saved[list]?.[i]?.[mode]?.index !== false }))
  }
  if (key === 'config') {
    const current = saved.layoutVersion === portfolioConfig.layoutVersion
    value.layoutVersion = portfolioConfig.layoutVersion
    // Content saved before an address was known holds it empty. To hide a link, remove it from the list.
    value.socialLinks = value.socialLinks.map((link) => (link.url ? link : { ...link, url: portfolioConfig.socialLinks.find((d) => d.id === link.id)?.url ?? '' }))
    if (value.professionalTitle.freelance === OLD_TITLE) value.professionalTitle.freelance = portfolioConfig.professionalTitle.freelance
    if (!current) {
      for (const mode of ['job', 'freelance']) {
        const base = portfolioConfig.heroHeadline[mode]
        const { text, emphasis } = value.heroHeadline[mode]
        // The headline is one sentence, so both halves change together or not at all.
        if (RETIRED.has(text) && RETIRED.has(emphasis)) value.heroHeadline[mode] = { ...base }
        value.heroDescription[mode] = refreshText(value.heroDescription[mode], portfolioConfig.heroDescription[mode])
        const { deep, light, dark } = value.theme[mode]
        if ([deep, light.accent, dark.accent].every((c, i) => c.toLowerCase() === OLD_THEMES[mode][i])) value.theme[mode] = portfolioConfig.theme[mode]
      }
      // The photo is back in the hero, drawn on the page.
      if (['', '/profile.jpg'].includes(value.personalInformation.photo)) value.personalInformation.photo = portfolioConfig.personalInformation.photo
      // Older saved layouts keep the visitor switch the current site already shows.
      value.allowVisitorModeSwitch = portfolioConfig.allowVisitorModeSwitch
      // The founder view now opens on a website shown on real devices.
      if (value.heroVisual.freelance === 'launch') value.heroVisual.freelance = 'studio'
    }
    value.enabledSections = {
      job: mergeSections(portfolioConfig.enabledSections.job, saved.enabledSections?.job, current),
      freelance: mergeSections(portfolioConfig.enabledSections.freelance, saved.enabledSections?.freelance, current),
    }
  }
  return value
}

// Uploaded files are stored as /api/... paths, which need the server's address when it is hosted separately.
function withAssetBase(value) {
  if (!API_BASE) return value
  return JSON.parse(JSON.stringify(value).replaceAll('"/api/files/', `"${API_BASE}/api/files/`))
}

// Search text used to live in the config. Carry over anything that was changed there.
const LEGACY = {
  job: ['Full-Stack & MERN Developer', 'Portfolio of a full-stack MERN developer: selected projects, technical skills, experience and resume.'],
  freelance: ['Freelance Full-Stack Developer', 'Independent full-stack developer building web applications and e-commerce stores for businesses.'],
}
export function legacySeo(old) {
  const home = { ...seo.pages.home }
  for (const mode of ['job', 'freelance']) {
    const { title, description } = old?.[mode] ?? {}
    home[mode] = {
      ...home[mode],
      ...(typeof title === 'string' && title && title !== LEGACY[mode][0] && { title: `{brand} — ${title}` }),
      ...(typeof description === 'string' && description && description !== LEGACY[mode][1] && { description }),
    }
  }
  return { ...seo, pages: { ...seo.pages, home } }
}

export function buildPortfolio(saved = {}) {
  const { config, ...content } = Object.fromEntries(Object.keys(defaults).map((key) => [key, resolve(key, saved[key])]))
  if (saved.seo === undefined && saved.config?.seo) content.seo = legacySeo(saved.config.seo)
  return withAssetBase({ config, content })
}

const CACHE = 'portfolio-content-v1'
const ETAG = 'portfolio-content-etag'

function cacheContent(saved, etag) {
  try {
    localStorage.setItem(CACHE, JSON.stringify(saved))
    if (etag) localStorage.setItem(ETAG, etag)
  } catch {
    // Storage can be blocked. The content is still used for this visit.
  }
}

function cachedEtag() {
  try {
    return localStorage.getItem(ETAG)
  } catch {
    return null
  }
}

// Content the server placed in the page, so the first paint already shows published edits.
export function embeddedContent() {
  try {
    const node = document.getElementById('portfolio-data')
    return node ? JSON.parse(node.textContent) : null
  } catch {
    return null
  }
}

export function cachedContent() {
  try {
    return JSON.parse(localStorage.getItem(CACHE))
  } catch {
    return null
  }
}

let pending

async function loadContent() {
  const early = typeof window !== 'undefined' ? window.__contentReq : null
  if (early) {
    window.__contentReq = null
    try {
      const saved = await early
      if (saved && typeof saved === 'object') {
        cacheContent(saved)
        return saved
      }
    } catch {
      // The early request can miss if this host does not proxy /api. The normal request follows.
    }
  }

  const cached = cachedContent()
  const etag = cachedEtag()
  const result = await apiAllow304('/content', {
    signal: AbortSignal.timeout(20000),
    headers: etag ? { 'If-None-Match': etag } : undefined,
  })
  if (result.notModified) return cached ?? {}
  cacheContent(result.data, result.etag)
  return result.data
}

export function fetchContent() {
  return (pending ??= loadContent().finally(() => {
    pending = null
  }))
}
