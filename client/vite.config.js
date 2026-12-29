import { existsSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// In development, /api is forwarded to the server using the PORT from server/.env.
const envFile = new URL('../server/.env', import.meta.url)
const port = process.env.API_PORT || (existsSync(envFile) && readFileSync(envFile, 'utf8').match(/^PORT=(\d+)/m)?.[1]) || '5050'
const proxy = { '/api': `http://localhost:${port}` }

// Starts downloading the two fonts together with the stylesheet.
const preloadFonts = {
  name: 'preload-fonts',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      const fonts = Object.keys(bundle ?? {}).filter((file) => file.endsWith('.woff2'))
      return fonts.map((file) => ({ tag: 'link', attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' }, injectTo: 'head' }))
    },
  },
}

// In development, serves the sitemap, robots.txt and each page's head tags from the published content.
const devSeo = {
  name: 'dev-seo',
  apply: 'serve',
  configureServer(server) {
    const load = async () => {
      const saved = await fetch(`http://localhost:${port}/api/content`, { signal: AbortSignal.timeout(1500) }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}))
      return { saved, ssr: await server.ssrLoadModule('/src/seo-server.js') }
    }
    server.middlewares.use(async (req, res, next) => {
      try {
        const path = req.url.split('?')[0]
        if (path === '/sitemap.xml' || path === '/robots.txt') {
          const { saved, ssr } = await load()
          const xml = path === '/sitemap.xml'
          res.setHeader('Content-Type', xml ? 'application/xml' : 'text/plain')
          return res.end(xml ? ssr.sitemapXml(saved) : ssr.robotsTxt(saved))
        }
        if (req.method !== 'GET' || !req.headers.accept?.includes('text/html') || path.startsWith('/api') || path.startsWith('/@')) return next()
        const { saved, ssr } = await load()
        const cookie = /(?:^|;\s*)portfolio_mode=(\w+)/.exec(req.headers.cookie ?? '')?.[1]
        const { meta } = ssr.metaFor(req.url, saved, cookie)
        const html = await server.transformIndexHtml(req.url, readFileSync(new URL('./index.html', import.meta.url), 'utf8'))
        res.statusCode = meta.status
        res.setHeader('Content-Type', 'text/html')
        if (meta.robots.startsWith('noindex')) res.setHeader('X-Robots-Tag', meta.robots)
        res.end(ssr.withHead(html, meta))
      } catch (error) {
        server.config.logger.warn(`SEO tags skipped: ${error.message}`)
        next()
      }
    })
  },
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), preloadFonts, devSeo],
  server: { proxy },
  preview: { proxy },
  build: isSsrBuild
    ? { outDir: 'dist-ssr', copyPublicDir: false, rollupOptions: { input: 'src/entry-server.jsx', output: { entryFileNames: 'entry-server.js' } } }
    : { manifest: true },
  ssr: isSsrBuild ? { noExternal: true } : {},
}))
