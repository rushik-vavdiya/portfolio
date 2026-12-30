import { validMode } from './hooks/useVisitorMode.js'
import './services/serviceDetails.js'
import { buildPortfolio } from './services/portfolioService.js'
import { headHtml, pageMeta, robots, sitemap } from './utils/seo.js'

export const sitemapXml = (saved = {}) => sitemap(buildPortfolio(saved))
export const robotsTxt = (saved = {}) => robots(buildPortfolio(saved))

// The head tags of a path, without rendering the page itself.
export function metaFor(url, saved = {}, preferredMode) {
  const { pathname, searchParams } = new URL(url, 'http://localhost')
  const portfolio = buildPortfolio(saved)
  const { config } = portfolio
  const visitor = validMode(searchParams.get('mode')) ?? validMode(preferredMode)
  const mode = (config.allowVisitorModeSwitch && visitor) || config.activeMode
  return { meta: pageMeta(portfolio, pathname, mode), mode, config, visitor, pathname }
}

export const withHead = (template, meta) => template.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => headHtml(meta))
