/**
 * The single source of truth for how the portfolio looks and behaves.
 * Values saved in the admin panel override these defaults.
 */
export const MODES = {
  job: 'Job Seeker',
  freelance: 'Freelancer / Founder',
}

const section = (id, enabled = true) => ({ id, enabled })

export const portfolioConfig = {
  // 'job' or 'freelance': what a visitor sees first.
  activeMode: 'job',
  // Lets visitors switch views themselves. Their choice is remembered, and ?mode=freelance links work.
  allowVisitorModeSwitch: true,

  personalInformation: {
    name: 'Rushik Vavdiya',
    monogram: 'RV',
    email: 'rushik.dev0@gmail.com',
    location: 'Surat, Gujarat, India',
    photo: '/profile-cutout.png', // Any photo works: it is traced and drawn on the page. A PNG without a background looks best. Empty shows the embroidered initials.
  },

  // Name and logo for the header, footer and browser tab. An empty name uses your own.
  brand: {
    job: { name: '', monogram: '', logo: '/logo-rv.svg' },
    freelance: { name: 'Astrix Code', monogram: 'AC', logo: '/logo-astrix.svg' },
  },

  professionalTitle: {
    job: 'Full-Stack Developer · MERN Stack Developer · Software Engineer',
    freelance: 'Founder, Astrix Code · Independent Web Developer',
  },

  heroHeadline: {
    job: { text: 'Full-stack developer building products a business can', emphasis: 'run on.' },
    freelance: { text: 'Websites and web apps that help', emphasis: 'your business grow.' },
  },

  heroDescription: {
    job: 'I design, build and test complete products: a car rental platform and a bookkeeping app that are live, a marketplace made of four apps, and an ERP covered by 96 automated tests. I currently work as a Web Developer at KG Krunch Solution.',
    freelance: 'I design and build business websites, Shopify and online stores, booking systems, business software, and AI features that connect to the tools you already use. You see working previews as we go, talk directly to the developer, and own the code at the end.',
  },

  availability: {
    job: { available: true, label: 'Open to full-time roles' },
    freelance: { available: true, label: 'Available for new projects' },
  },

  // Raised when the default layout changes, so older saved layouts are migrated once.
  layoutVersion: 7,
  // Menu pages are defined in config/pages.js.
  // Array order = order on the page.
  enabledSections: {
    job: [
      section('hero'),
      section('ribbon'),
      section('builds'),
      section('showcase'),
      section('changes'),
      section('process'),
      section('proof'),
      section('explore'),
      section('about'),
      section('principles'),
      section('strengths'),
      section('fit'),
      section('skills'),
      section('matrix'),
      section('flow'),
      section('quality'),
      section('integrations'),
      section('github'),
      section('experience'),
      section('evaluate'),
      section('tracks'),
      section('start'),
      section('looking'),
      section('education', false),
      section('resume'),
      section('projects'),
      section('problems'),
      section('compare'),
      section('gallery'),
      section('services', false),
      section('engagements', false),
      section('handover', false),
      section('needs', false),
      section('planner', false),
      section('testimonials', false),
      section('contact'),
      section('starters'),
      section('next'),
      section('faq'),
    ],
    freelance: [
      section('hero'),
      section('ribbon'),
      section('builds'),
      section('showcase'),
      section('changes'),
      section('process'),
      section('proof'),
      section('explore'),
      section('about'),
      section('principles'),
      section('strengths'),
      section('fit'),
      section('skills'),
      section('matrix'),
      section('flow'),
      section('quality'),
      section('integrations'),
      section('github', false),
      section('experience'),
      section('evaluate'),
      section('tracks'),
      section('start'),
      section('looking', false),
      section('education', false),
      section('resume', false),
      section('projects'),
      section('problems'),
      section('compare'),
      section('gallery'),
      section('services'),
      section('engagements'),
      section('handover'),
      section('needs'),
      section('planner'),
      section('testimonials', false),
      section('contact'),
      section('starters'),
      section('next'),
      section('faq'),
    ],
  },

  // `to` is a section id, or use `action: 'resume'` to download the resume.
  cta: {
    job: {
      header: { label: 'Contact Me', to: 'contact' },
      primary: { label: 'Download Resume', action: 'resume' },
      secondary: { label: 'View Projects', to: 'projects' },
      tertiary: { label: 'Contact Me', to: 'contact' },
    },
    freelance: {
      header: { label: 'Start a Project', to: 'contact' },
      primary: { label: 'Start a Project', to: 'contact' },
      secondary: { label: 'View My Work', to: 'projects' },
      tertiary: { label: "Let's Discuss Your Project", to: 'contact' },
    },
  },

  resume: {
    url: '/resume.pdf',
    fileName: 'Rushik-Vavdiya-Resume.pdf',
    lastUpdated: '2026-12-29',
  },

  contact: {
    job: {
      title: 'Hiring for your team?',
      intro: 'Tell me about the role, the team and the stack. Interview invitations are welcome.',
      subjectPlaceholder: 'e.g. Interview for MERN Developer role',
      messagePlaceholder: 'A few lines about the role and the next step.',
      submitLabel: 'Send message',
    },
    freelance: {
      title: "Let's discuss your project",
      intro: 'Share what you want to build, where your business is today and any deadline you are working towards.',
      subjectPlaceholder: 'e.g. A new website for our business',
      messagePlaceholder: 'Goals, key features, timeline and budget range.',
      submitLabel: 'Send inquiry',
    },
  },

  // A link with an empty url is hidden.
  socialLinks: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/rushik-vavdiya' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rushik-vavdiya-616423358' },
  ],

  // Light is the default. Visitors can switch, and their choice is remembered.
  theme: {
    defaultScheme: 'light',
    allowToggle: true,
    // `deep` fills the header, page openings and footer. More combinations are in utils/theme.js.
    job: {
      deep: '#0e1a33',
      light: { accent: '#2451d1', accentSoft: '#e5eafa' },
      dark: { accent: '#8fb2ff', accentSoft: '#8fb2ff1f' },
    },
    freelance: {
      deep: '#0e1a33',
      light: { accent: '#2451d1', accentSoft: '#e5eafa' },
      dark: { accent: '#8fb2ff', accentSoft: '#8fb2ff1f' },
    },
  },

  // 'portrait' draws the profile photo, or shows the embroidered initials when none is set. 'studio' shows a website on a laptop and phone,
  // and 'launch' an animation of what the software does.
  heroVisual: { job: 'portrait', freelance: 'studio' },
}
