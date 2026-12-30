import { Briefcase, Code, FileText, FolderKanban, Globe, Home, LayoutDashboard, LayoutList, Mail, MessageSquareQuote, Palette, Search, ToggleLeft, User, UserCog, Wrench } from 'lucide-react'

export const sectionNames = { hero: 'Hero', builds: 'What I build', showcase: 'Selected work', process: 'How I work', about: 'About', principles: 'Principles', skills: 'Skills', matrix: 'Tool usage', github: 'GitHub', experience: 'Experience', looking: 'Next role', education: 'Education', resume: 'Resume', projects: 'Projects', services: 'Services', engagements: 'Ways to work', testimonials: 'Testimonials', contact: 'Contact form', faq: 'FAQ', ribbon: 'Kinds of work strip', changes: 'Before and after', explore: 'Where next', strengths: 'What I bring', fit: 'A good match', flow: 'One click through the stack', integrations: 'Connected services', quality: 'Quality checks', tracks: 'Two tracks of work', start: 'First weeks', proof: 'Evidence', evaluate: 'Questions reviewers ask', gallery: 'Screens', problems: 'Hard parts', compare: 'Projects compared', planner: 'Project planner', needs: 'What the client prepares', handover: 'What you keep', starters: 'Ready-made messages', next: 'What happens next' }

const words = {
  q: 'Question', a: 'Answer', url: 'Link', src: 'Image', alt: 'Image description', imageAlt: 'Image description', mobileImage: 'Phone screenshot', liveUrl: 'Live site link', githubUrl: 'GitHub link',
  cta: 'Button subject', processSteps: 'Roadmap steps', skillGroups: 'Skills', lookingFor: 'Next role', numbers: 'Numbers', job: 'Full-time view', freelance: 'Freelance view',
  seo: 'SEO', heroVisual: 'Hero picture', copy: 'Site text', sections: 'Section headings', labels: 'Labels and buttons', form: 'Contact form', caseStudy: 'Case study headings',
  notFound: 'Page not found', problem: 'Page did not load', handover: 'What you keep', now: 'Right now', github: 'GitHub', faq: 'FAQ', builds: 'What I build', to: 'Links to', action: 'Button action',
  header: 'Header button', primary: 'Main hero button', secondary: 'Second hero link', tertiary: 'Footer button', activeMode: 'Default view',
  allowVisitorModeSwitch: 'Let visitors switch between views', defaultScheme: 'Visitors start in', allowToggle: 'Let visitors switch between light and dark', accentSoft: 'Soft accent',
  isSample: 'This is sample content', project: 'Linked project', visual: 'Sketch shown without an image', slug: 'Page address', group: 'Group', idealFor: 'Right for you if', deliverables: 'What is included',
  stack: 'Technology stack', freelancePages: 'Freelance page names', accessibility: 'Screen reader labels', personalInformation: 'Personal information',
  professionalTitle: 'Professional title', heroHeadline: 'Hero headline', heroDescription: 'Hero description', socialLinks: 'Social links', fileName: 'Download file name',
  scene: 'Animated drawing', demo: 'Animated drawing', ribbon: 'Kinds of work strip', changes: 'Before and after', routes: 'Where next', fit: 'A good match', yes: 'A good match if', no: 'Probably not if', requestFlow: 'One click through the stack', quality: 'Quality checks', firstWeeks: 'First weeks', proof: 'Evidence', evaluate: 'Questions reviewers ask', area: 'Topic', tradeoff: 'Trade-off', facts: 'Key facts', verification: 'How it was checked', limits: 'What to improve next',
  planner: 'Project planner', clientNeeds: 'What the client prepares', starters: 'Ready-made messages', nextSteps: 'What happens next', types: 'Kinds of project', needs: 'Features to choose', stages: 'Stages', when: 'Time', tool: 'Tool',
  signs: 'Signs the client needs this', features: 'What they get', steps: 'Steps', prepare: 'What the client prepares', tagline: 'Short line in the menu', headline: 'Page headline', servicesMenu: 'Services menu', servicePage: 'Service page headings', launchFlow: 'Hero drawing (up to 3)', launchIn: 'Hero drawing, top caption', launchSystem: 'Hero drawing, system name', launchLive: 'Hero drawing, live label', launchOut: 'Hero drawing, bottom caption', row: 'What the system shows', done: 'What gets done',
  lastUpdated: 'Last updated', timeZone: 'Time zone', timeZoneLabel: 'Time zone label',
}
export const labelOf = (key) => words[key] ?? String(key).replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())

// Short help shown under a field.
export const hints = {
  slug: 'Used in the page address. Leave empty to create it from the name.',
  imageAlt: 'Describes the image for screen readers. Leave empty to use the project name.',
  alt: 'Describes the image for screen readers.',
  to: 'A page name such as contact, a path such as /projects/orla, or a full https:// link.',
  photo: 'Shown as a silver dot drawing, never as the photo itself. A PNG with the background removed looks best. Leave empty to show your initials being embroidered instead.',
  logo: 'Leave empty to show the initials.',
  timeZone: 'A time zone name such as Asia/Kolkata.',
  monogram: 'Up to three letters. Embroidered in the hero and shown when there is no logo.',
  limits: 'Being open about these builds trust with senior reviewers.',
  scene: 'The animation shown for this item.',
  results: 'Only add results you can back up. An empty list hides this block.',
  image: 'Optional. Leave empty to use the drawing.',
  isSample: 'Marks this entry as a sample on the site.',
}

// Admin menu. Each tab edits one or more saved content items.
export const groups = [
  { title: 'Overview', tabs: [
    { id: 'dashboard', title: 'Dashboard', icon: LayoutDashboard, custom: 'dashboard' },
    { id: 'messages', title: 'Messages', icon: Mail, custom: 'messages', note: 'Messages sent through the contact form.' },
  ] },
  { title: 'Site', tabs: [
    { id: 'view', title: 'Full-time / Freelance', icon: ToggleLeft, note: 'Which view visitors see first, the switch between them, and availability.', key: 'config', fields: ['activeMode', 'allowVisitorModeSwitch', 'brand', 'availability'] },
    { id: 'sections', title: 'Sections', icon: LayoutList, note: 'Show, hide and reorder the sections of each page.', key: 'config', custom: 'sections' },
    { id: 'profile', title: 'Profile and hero', icon: User, note: 'Your details and the opening of the home page.', key: 'config', fields: ['personalInformation', 'professionalTitle', 'heroHeadline', 'heroDescription', 'heroVisual', 'socialLinks'] },
    { id: 'buttons', title: 'Buttons and contact', icon: Globe, note: 'Call-to-action buttons, the contact page text and your resume.', key: 'config', fields: ['cta', 'contact', 'resume'], preview: '/contact' },
    { id: 'theme', title: 'Theme colours', icon: Palette, note: 'Colours of the whole site, with ready-made combinations.', key: 'config', fields: ['theme'] },
  ] },
  { title: 'Content', tabs: [
    { id: 'home', title: 'Home page', icon: Home, note: 'What you build, your numbers, clients and how you work.', keys: ['ribbon', 'builds', 'numbers', 'clients', 'proof', 'changes', 'processSteps', 'routes'] },
    { id: 'about', title: 'About', icon: User, note: 'Your introduction, current focus and principles.', keys: ['about', 'now', 'strengths', 'principles', 'fit'], preview: '/about' },
    { id: 'skills', title: 'Skills', icon: Code, note: 'Skill groups, integrations and GitHub repositories.', keys: ['skillGroups', 'requestFlow', 'integrations', 'quality', 'github'], preview: '/skills' },
    { id: 'experience', title: 'Experience', icon: Briefcase, note: 'Roles, education, tracks of work and what you are looking for.', keys: ['experience', 'education', 'tracks', 'evaluate', 'firstWeeks', 'lookingFor'], preview: '/experience' },
    { id: 'projects', title: 'Projects', icon: FolderKanban, note: 'Each project has a card and a case study page.', keys: ['projects'], preview: '/projects' },
    { id: 'services', title: 'Services', icon: Wrench, note: 'Each service has its own page and a place in the Services menu. Open one to edit all of its page.', keys: ['services', 'planner', 'engagements', 'clientNeeds', 'handover'], preview: '/services', mode: 'freelance' },
    { id: 'trust', title: 'Contact, FAQ and testimonials', icon: MessageSquareQuote, note: 'Ready-made messages, what happens next, common questions and client feedback.', keys: ['starters', 'nextSteps', 'faq', 'testimonials'], preview: '/contact' },
    { id: 'copy', title: 'Headings and labels', icon: FileText, note: 'Section headings, menu names, buttons and other text across the site.', keys: ['copy'] },
  ] },
  { title: 'Settings', tabs: [
    { id: 'seo', title: 'SEO', icon: Search, note: 'How each page appears in search results and when shared.', key: 'seo', custom: 'seo' },
    { id: 'account', title: 'Account', icon: UserCog, custom: 'account', note: 'Change your admin password.' },
  ] },
]

export const tabs = groups.flatMap((g) => g.tabs.map((t) => ({ ...t, group: g.title })))
export const tabKeys = (tab) => tab.keys ?? (tab.key ? [tab.key] : [])
