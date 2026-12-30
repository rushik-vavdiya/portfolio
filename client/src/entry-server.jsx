import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { preloadVisual } from './components/sections/heroVisuals.js'
import { groupNames, sectionRegistry } from './components/sections/registry.js'
import { pages, pageSections } from './config/pages.js'
import { PortfolioProvider } from './context/PortfolioContext.jsx'
import { preloadRoute } from './routes/AppRoutes.jsx'
import { metaFor, withHead } from './seo-server.js'
import { buildPortfolio } from './services/portfolioService.js'
import { servicePath } from './utils/services.js'
import { themeVars } from './utils/theme.js'

export { metaFor, robotsTxt, sitemapXml, withHead } from './seo-server.js'

export function publicPaths(saved = {}) {
  const { content } = buildPortfolio(saved)
  return [...pages.map((p) => p.path), ...content.projects.map((p) => `/projects/${p.slug}`), ...content.services.map(servicePath)]
}

// Renders one public page to HTML, with the same markup the browser then hydrates.
export async function render(url, saved = {}, preferredMode) {
  const { meta, mode, config, visitor, pathname } = metaFor(url, saved, preferredMode)
  await Promise.all([preloadRoute(pathname), pathname === '/' && preloadVisual(config, mode)])
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <PortfolioProvider initial={saved} initialMode={visitor}>
          <App />
        </PortfolioProvider>
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Infinity },
  )
  const html = await new Response(prelude).text()
  return { html, mode, config, meta }
}

export const routeChunks = {
  ...Object.fromEntries(groupNames.map((g) => [g, `src/components/sections/groups/${g}.js`])),
  project: 'src/pages/ProjectDetails.jsx',
  service: 'src/pages/ServicePage.jsx',
}

// Asks the browser to fetch this page's code in parallel with the main bundle.
export function withPreloads(html, path, mode, chunks) {
  const clean = path.replace(/\/+$/, '') || '/'
  const page = pages.find((p) => p.path === clean)
  const keys = clean.startsWith('/projects/') ? ['project'] : clean.startsWith('/services/') ? ['service'] : page ? pageSections(page).map((id) => sectionRegistry[id]?.group) : []
  const files = new Set(keys.flatMap((k) => chunks[k] ?? []))
  const links = [...files].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('')
  return links ? html.replace('</head>', () => `${links}</head>`) : html
}

const escapeJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

// Places a rendered page into the built index.html.
export function fillTemplate(template, { html, mode, config, meta }, saved) {
  const theme = config.theme[mode]
  const safe = [theme.deep, theme.light.accent, theme.light.accentSoft, theme.dark.accent, theme.dark.accentSoft].every((c) => /^#[0-9a-f]{3,8}$/i.test(c))
  const vars = (scheme) => Object.entries(themeVars(theme, scheme)).map(([k, v]) => `${k}:${v}`).join(';')
  const style = `<style>html:root{${vars('light')}}html[data-theme="dark"]{${vars('dark')}}</style>`
  const data = saved ? `<script type="application/json" id="portfolio-data">${escapeJson(saved)}</script>` : ''
  return withHead(template, meta)
    .replace(/(name="theme-color" content=")[^"]*/, (all, start) => (safe ? start + theme.deep : all))
    .replace('</head>', () => `${safe ? style : ''}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-mode="${mode}">${html}</div>${data}`)
}
