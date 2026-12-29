import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import express from 'express'
import { compressBody, encodingFor } from './compress.js'
import { onContentChange, published } from './content.js'

const dist = fileURLToPath(new URL('../../client/dist', import.meta.url))
const ssr = fileURLToPath(new URL('../../client/dist-ssr', import.meta.url))

const cacheFor = (path) =>
  path.startsWith('/assets/') ? 'public, max-age=31536000, immutable'
    : /\.(avif|webp|jpe?g|png|svg|pdf|woff2)$/i.test(path) ? 'public, max-age=2592000, stale-while-revalidate=86400'
      : 'no-cache'

// Hosts the built site and renders each public page with the published content.
export async function site(app) {
  if (!existsSync(dist)) return
  const renderer = existsSync(join(ssr, 'entry-server.js')) ? await import(pathToFileURL(join(ssr, 'entry-server.js'))) : null
  const template = readFileSync(renderer ? join(ssr, 'template.html') : join(dist, 'index.html'), 'utf8')
  const chunks = renderer ? JSON.parse(readFileSync(join(ssr, 'chunks.json'), 'utf8')) : {}

  if (renderer) {
    app.get('/sitemap.xml', async (req, res) => {
      res.set('Cache-Control', 'no-cache').type('application/xml').send(renderer.sitemapXml((await published()).value))
    })
    app.get('/robots.txt', async (req, res) => {
      res.set('Cache-Control', 'no-cache').type('text/plain').send(renderer.robotsTxt((await published()).value))
    })
    // Pages are always rendered here, so the static copies are not served directly.
    app.get(/^\/.*\.html$/, (req, res) => res.redirect(301, req.path.replace(/(index)?\.html$/, '').replace(/(.)\/$/, '$1') || '/'))
  }

  // Precompressed static files.
  app.use((req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || !extname(req.path)) return next()
    const encoding = encodingFor(req)
    if (!encoding) return next()
    let path
    try {
      path = decodeURIComponent(req.path)
    } catch {
      return next()
    }
    const file = normalize(join(dist, path))
    const packed = `${file}.${encoding === 'br' ? 'br' : 'gz'}`
    if (!file.startsWith(dist + sep) || !existsSync(packed)) return next()
    res.type(extname(file)).set({ 'Content-Encoding': encoding, 'Cache-Control': cacheFor(path) }).vary('Accept-Encoding')
    res.sendFile(packed, { headers: { 'Content-Type': res.get('Content-Type') } }, (error) => error && !res.headersSent && next())
  })
  app.use(express.static(dist, { index: false, redirect: false, setHeaders: (res, file) => res.set('Cache-Control', cacheFor(`/${file.slice(dist.length + 1).split(sep).join('/')}`)) }))

  // Only the site's own scripts run. The inline theme script is allowed by its hash.
  const inline = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${createHash('sha256').update(m[1].replace(/\r\n?/g, '\n')).digest('base64')}'`)
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${inline.join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' https: data: blob:",
    "font-src 'self'",
    "connect-src 'self' https:",
    "frame-src 'self'",
    "frame-ancestors 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')

  const adminShell = renderer && renderer.withHead(template, renderer.metaFor('/admin').meta)
  const pages = new Map()
  onContentChange(() => pages.clear())

  async function page(path, mode) {
    const { value, etag } = await published()
    const key = `${etag}|${path}|${mode}`
    if (!pages.has(key)) {
      if (pages.size > 200) pages.clear()
      const url = mode ? `${path}?mode=${mode}` : path
      const entry = renderer.render(url, value).then((result) => ({ html: renderer.withPreloads(renderer.fillTemplate(template, result, value), path, result.mode, chunks), status: result.meta.status, robots: result.meta.robots, packed: {} }))
      entry.catch(() => pages.delete(key))
      pages.set(key, entry)
    }
    return pages.get(key)
  }

  app.get('/{*path}', async (req, res) => {
    const path = req.path.replace(/\/+$/, '') || '/'
    res.set({ 'Cache-Control': 'no-cache', 'Content-Security-Policy': csp }).vary('Cookie')
    // The admin preview fills this empty shell with unsaved content in the browser.
    if (path === '/admin' || path.startsWith('/admin/') || req.query.preview === '1') {
      res.set('X-Robots-Tag', 'noindex, nofollow')
      return res.type('html').send(renderer ? adminShell : template)
    }
    if (!renderer) return res.type('html').send(template)
    const asked = req.query.mode ?? req.cookies?.portfolio_mode
    const mode = asked === 'job' || asked === 'freelance' ? asked : ''
    const known = renderer.publicPaths((await published()).value).includes(path)
    // Every unknown address shares one not-found page.
    const entry = await page(known ? path : '/404', mode)
    res.status(entry.status)
    if (entry.robots.startsWith('noindex')) res.set('X-Robots-Tag', entry.robots)
    const encoding = encodingFor(req)
    if (!encoding) return res.type('html').send(entry.html)
    entry.packed[encoding] ??= await compressBody(entry.html, encoding)
    res.type('html').set('Content-Encoding', encoding).vary('Accept-Encoding').send(entry.packed[encoding])
  })
}
