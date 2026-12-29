import { pageLabel, pages } from '../config/pages.js'
import { imageInfo } from './images.js'
import { servicePath } from './services.js'

export const MODES = ['job', 'freelance']
export const blankEntry = () => ({ title: '', description: '', keywords: '', canonicalUrl: '', image: '', index: true })

export const cleanPath = (path) => path.replace(/\/+$/, '') || '/'

export function siteUrl(seo) {
  const url = seo.siteUrl.trim().replace(/\/+$/, '')
  return /^https?:\/\/[^/\s]+/i.test(url) ? url : 'http://localhost:5173'
}

export function absolute(base, value) {
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value
  return base + (value.startsWith('/') ? value : `/${value}`)
}

const enabled = (config, mode) => config.enabledSections[mode].filter((s) => s.enabled).map((s) => s.id)
const brandOf = (config, mode) => config.brand[mode].name || config.personalInformation.name

// The address that opens a page in a given view.
export function viewPath(config, path, mode) {
  return mode === config.activeMode || !config.allowVisitorModeSwitch ? path : `${path}?mode=${mode}`
}

export function findRoute(content, config, path, mode) {
  const page = pages.find((p) => p.path === path)
  if (page) return page.id === 'home' || enabled(config, mode).includes(page.main) ? { page } : null
  const slug = /^\/projects\/([^/]+)$/.exec(path)?.[1]
  const project = slug && content.projects.find((p) => p.slug === slug)
  if (project) return { project }
  const service = enabled(config, mode).includes('services') && content.services.find((s) => servicePath(s) === path)
  return service ? { service } : null
}

export function storedEntry(seo, route, mode) {
  if (route.project) return seo.projects.find((p) => p.slug === route.project.slug)?.[mode] ?? blankEntry()
  if (route.service) return seo.services.find((s) => s.slug === route.service.slug)?.[mode] ?? blankEntry()
  return seo.pages[route.page.id]?.[mode] ?? blankEntry()
}

// What a page uses when a field is left empty.
export function fallbackEntry({ config, content }, route, path, mode) {
  const brand = brandOf(config, mode)
  const canonical = absolute(siteUrl(content.seo), viewPath(config, path, mode))
  const shared = content.seo.socialImage[mode]
  if (route.project) {
    const p = route.project
    return { title: `${p.name} case study — ${brand}`, description: p.summary, keywords: [p.name, p.category, ...p.stack].filter(Boolean).join(', '), canonical, image: p.image || shared }
  }
  if (route.service) {
    const s = route.service
    return { title: `${s.name} — ${brand}`, description: `${s.description} ${s.idealFor}`.trim(), keywords: [s.name, s.group, ...s.technologies].filter(Boolean).join(', '), canonical, image: shared }
  }
  const head = content.copy.sections[route.page.main]?.[mode]
  const label = pageLabel(route.page, mode, content.copy.navigation)
  return {
    title: route.page.id === 'home' ? brand : `${label} — ${brand}`,
    description: head?.intro || config.heroDescription[mode],
    keywords: '',
    canonical,
    image: shared,
  }
}

function socialImage(base, src) {
  if (!src) return null
  const info = imageInfo(src)
  const clean = src.replace(/#\d+x\d+$/, '')
  const cloud = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/.exec(clean)
  if (cloud) return { url: `${cloud[1]}f_jpg,q_auto,c_fill,g_auto,w_1200,h_630/${cloud[2]}`, width: 1200, height: 630 }
  const size = info.width ? { width: info.width, height: info.height } : /^\/og\//.test(clean) ? { width: 1200, height: 630 } : {}
  return { url: absolute(base, clean), ...size }
}

function structuredData({ config, content }, route, meta, mode, base) {
  const person = config.personalInformation
  const url = (path) => absolute(base, viewPath(config, path, mode))
  const sections = enabled(config, mode)
  const personId = `${base}/#person`
  const orgId = `${base}/#organization`
  const siteId = `${base}/#website`
  const socials = config.socialLinks.map((l) => l.url).filter((u) => /^https?:\/\//.test(u))
  const [locality, region, country] = person.location.split(',').map((s) => s.trim())
  const address = locality ? { '@type': 'PostalAddress', addressLocality: locality, ...(region && { addressRegion: region }), ...(country && { addressCountry: country }) } : undefined
  const orgName = config.brand.freelance.name || 'Astrix Code'
  const orgLogo = config.brand.freelance.logo
  const orgUrl = absolute(base, viewPath(config, '/', 'freelance'))
  const provider = mode === 'freelance' ? { '@id': orgId } : { '@id': personId }

  const graph = [
    {
      '@type': 'Person',
      '@id': personId,
      name: person.name,
      url: absolute(base, viewPath(config, '/', 'job')),
      jobTitle: config.professionalTitle.job.split('·')[0].trim(),
      description: config.heroDescription.job,
      ...(person.email && { email: `mailto:${person.email}` }),
      ...(person.photo && { image: absolute(base, person.photo.replace(/#\d+x\d+$/, '')) }),
      ...(address && { address }),
      ...(socials.length && { sameAs: socials }),
      knowsAbout: [...new Set(content.skillGroups.flatMap((g) => g.items))],
    },
    {
      '@type': 'Organization',
      '@id': orgId,
      name: orgName,
      url: orgUrl,
      description: config.heroDescription.freelance,
      founder: { '@id': personId },
      ...(orgLogo && { logo: absolute(base, orgLogo.replace(/#\d+x\d+$/, '')) }),
      ...(person.email && { email: person.email }),
      ...(address && { address }),
    },
    {
      '@type': 'WebSite',
      '@id': siteId,
      url: `${base}/`,
      name: brandOf(config, config.activeMode),
      alternateName: brandOf(config, config.activeMode === 'job' ? 'freelance' : 'job'),
      publisher: { '@id': config.activeMode === 'freelance' ? orgId : personId },
      inLanguage: 'en',
    },
    {
      '@type': route.page?.id === 'about' ? 'AboutPage' : route.page?.id === 'contact' ? 'ContactPage' : route.page?.id === 'projects' ? 'CollectionPage' : 'WebPage',
      '@id': `${meta.canonical}#webpage`,
      url: meta.canonical,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': siteId },
      about: provider,
    },
  ]

  const nav = content.copy.navigation
  const crumb = (id) => {
    const p = pages.find((x) => x.id === id)
    return [pageLabel(p, mode, nav), url(p.path)]
  }
  const trail = [crumb('home')]
  if (route.project) {
    if (sections.includes('projects')) trail.push(crumb('projects'))
    trail.push([route.project.name, meta.canonical])
  } else if (route.service) trail.push(crumb('services'), [route.service.name, meta.canonical])
  else if (route.page.id !== 'home') trail.push([pageLabel(route.page, mode, nav), meta.canonical])
  if (trail.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    })
  }

  const work = (p) => ({
    '@type': 'CreativeWork',
    '@id': `${url(`/projects/${p.slug}`)}#work`,
    name: p.name,
    url: url(`/projects/${p.slug}`),
    description: p.summary,
    genre: p.category,
    keywords: p.stack.join(', '),
    creator: { '@id': personId },
    ...(p.image && { image: socialImage(base, p.image).url }),
    ...((p.liveUrl || p.githubUrl) && { sameAs: [p.liveUrl, p.githubUrl].filter((u) => /^https?:\/\//.test(u)) }),
  })
  if (route.project) graph.push(work(route.project))
  if (route.page?.id === 'projects' && content.projects.length) {
    graph.push({ '@type': 'ItemList', itemListElement: content.projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: work(p) })) })
  }
  if (route.page?.id === 'home' && sections.includes('showcase')) graph.push(...content.projects.slice(0, 4).map(work))

  if (route.page?.id === 'services' || route.service) {
    graph.push(...(route.service ? [route.service] : content.services).map((s) => ({
      '@type': 'Service',
      '@id': `${url(servicePath(s))}#service`,
      name: s.name,
      serviceType: s.name,
      description: s.description,
      provider,
      url: url(servicePath(s)),
    })))
  }

  const faq = (route.service?.faq ?? content.faq[mode]).filter((f) => f.q && f.a)
  if ((route.service || (route.page?.id === 'contact' && sections.includes('faq'))) && faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faq`,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

// Every tag a page needs. Used by the server, the build, the browser and the admin preview.
export function pageMeta(portfolio, pathname, mode) {
  const { config, content } = portfolio
  const seo = content.seo
  const path = cleanPath(pathname)
  const base = siteUrl(seo)
  const brand = brandOf(config, mode)

  if (path === '/admin' || path.startsWith('/admin/')) {
    return { status: 200, title: 'Portfolio admin', description: 'Manage portfolio content.', robots: 'noindex, nofollow', private: true }
  }
  const route = findRoute(content, config, path, mode)
  if (!route) {
    const t = content.copy.notFound
    return { status: 404, title: `${t.title} — ${brand}`, description: t.text, robots: 'noindex, follow', private: true }
  }

  const own = storedEntry(seo, route, mode)
  const auto = fallbackEntry(portfolio, route, path, mode)
  const meta = {
    status: 200,
    title: (own.title.trim() || auto.title).replaceAll('{brand}', brand),
    description: (own.description.trim() || auto.description).replaceAll('{brand}', brand),
    keywords: own.keywords.trim() || auto.keywords,
    canonical: own.canonicalUrl.trim() ? absolute(base, own.canonicalUrl.trim()) : auto.canonical,
    image: socialImage(base, own.image || auto.image),
    robots: seo.allowIndexing && own.index ? 'index, follow, max-image-preview:large' : 'noindex, follow',
    type: route.project ? 'article' : 'website',
    siteName: brand,
    twitter: seo.twitterHandle.trim() ? `@${seo.twitterHandle.trim().replace(/^@/, '')}` : '',
    index: seo.allowIndexing && own.index,
  }
  meta.jsonLd = structuredData(portfolio, route, meta, mode, base)
  return meta
}

// The head tags for a page, as data so both the server and the browser can write them.
export function headTags(meta) {
  const tags = [
    ['meta', { name: 'description', content: meta.description }],
    ['meta', { name: 'robots', content: meta.robots }],
  ]
  if (meta.private) return tags
  const add = (attr, key, content) => content && tags.push(['meta', { [attr]: key, content: String(content) }])
  add('name', 'keywords', meta.keywords)
  tags.push(['link', { rel: 'canonical', href: meta.canonical }])
  add('property', 'og:type', meta.type)
  add('property', 'og:site_name', meta.siteName)
  add('property', 'og:title', meta.title)
  add('property', 'og:description', meta.description)
  add('property', 'og:url', meta.canonical)
  add('property', 'og:locale', 'en_US')
  add('name', 'twitter:card', meta.image ? 'summary_large_image' : 'summary')
  add('name', 'twitter:site', meta.twitter)
  add('name', 'twitter:title', meta.title)
  add('name', 'twitter:description', meta.description)
  if (meta.image) {
    add('property', 'og:image', meta.image.url)
    add('property', 'og:image:width', meta.image.width)
    add('property', 'og:image:height', meta.image.height)
    add('property', 'og:image:alt', meta.title)
    add('name', 'twitter:image', meta.image.url)
    add('name', 'twitter:image:alt', meta.title)
  }
  return tags
}

const escapeHtml = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const jsonForScript = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

export function headHtml(meta) {
  const tags = headTags(meta).map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${escapeHtml(v)}"`).join(' ')} data-seo />`)
  if (meta.jsonLd) tags.push(`<script type="application/ld+json" data-seo>${jsonForScript(meta.jsonLd)}</script>`)
  return `<title>${escapeHtml(meta.title)}</title>${tags.join('')}`
}

export function sitemap({ config, content }) {
  const seo = content.seo
  const base = siteUrl(seo)
  const modes = config.allowVisitorModeSwitch ? [config.activeMode, ...MODES.filter((m) => m !== config.activeMode)] : [config.activeMode]
  const paths = [...pages.map((p) => p.path), ...content.projects.map((p) => `/projects/${p.slug}`), ...content.services.map(servicePath)]
  const urls = new Set()
  for (const mode of modes) {
    for (const path of paths) {
      const meta = pageMeta({ config, content }, path, mode)
      // Only pages that are their own canonical belong in the sitemap.
      if (meta.status === 200 && meta.index && meta.canonical === absolute(base, viewPath(config, path, mode))) urls.add(meta.canonical)
    }
  }
  const body = [...urls].map((u) => `  <url><loc>${escapeHtml(u)}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}

export function robots({ content }) {
  const seo = content.seo
  if (!seo.allowIndexing) return 'User-agent: *\nDisallow: /\n'
  return `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/admin\nDisallow: /api/auth\n\nSitemap: ${siteUrl(seo)}/sitemap.xml\n`
}
