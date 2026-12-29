import { lazyWithPreload } from '../../utils/lazy.jsx'
import Hero from './Hero.jsx'

Hero.preload = () => Promise.resolve()
Hero.isLoaded = () => true

// Sections of one page share a chunk, so opening a page costs one request.
const groups = {
  builds: () => import('./groups/builds.js'),
  home: () => import('./groups/home.js'),
  about: () => import('./groups/about.js'),
  skills: () => import('./groups/skills.js'),
  experience: () => import('./groups/experience.js'),
  projects: () => import('./groups/projects.js'),
  services: () => import('./groups/services.js'),
  testimonials: () => import('./groups/testimonials.js'),
  contact: () => import('./groups/contact.js'),
}

function section(group, id) {
  const Component = lazyWithPreload(() => groups[group]().then((m) => ({ default: m[id] })))
  Component.group = group
  return Component
}

export const groupNames = Object.keys(groups)

// Loads every section a page shows, so it can render or hydrate without placeholders.
export const preloadSections = (ids) => Promise.all(ids.map((id) => sectionRegistry[id]?.preload()))

// Maps the section ids used in the config to components.
export const sectionRegistry = {
  hero: Hero,
  builds: section('builds', 'builds'),
  showcase: section('home', 'showcase'),
  process: section('home', 'process'),
  about: section('about', 'about'),
  principles: section('about', 'principles'),
  skills: section('skills', 'skills'),
  matrix: section('skills', 'matrix'),
  github: section('skills', 'github'),
  experience: section('experience', 'experience'),
  looking: section('experience', 'looking'),
  education: section('experience', 'education'),
  resume: section('experience', 'resume'),
  projects: section('projects', 'projects'),
  services: section('services', 'services'),
  engagements: section('services', 'engagements'),
  testimonials: section('testimonials', 'testimonials'),
  contact: section('contact', 'contact'),
  faq: section('contact', 'faq'),
  ribbon: section('home', 'ribbon'),
  changes: section('home', 'changes'),
  explore: section('home', 'explore'),
  strengths: section('about', 'strengths'),
  fit: section('about', 'fit'),
  flow: section('skills', 'flow'),
  integrations: section('skills', 'integrations'),
  quality: section('skills', 'quality'),
  tracks: section('experience', 'tracks'),
  start: section('experience', 'start'),
  proof: section('home', 'proof'),
  evaluate: section('experience', 'evaluate'),
  gallery: section('projects', 'gallery'),
  problems: section('projects', 'problems'),
  compare: section('projects', 'compare'),
  planner: section('services', 'planner'),
  needs: section('services', 'needs'),
  handover: section('services', 'handover'),
  starters: section('contact', 'starters'),
  next: section('contact', 'next'),
}
