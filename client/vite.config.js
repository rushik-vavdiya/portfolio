import { existsSync, readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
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

// Opens the content request and the hero photo while HTML is still arriving.
function earlyLoad(api) {
  return {
    name: 'early-load',
    transformIndexHtml: {
      order: 'pre',
      handler() {
        const tags = [
          { tag: 'link', attrs: { rel: 'preload', as: 'image', type: 'image/avif', href: '/img/profile-cutout-480.avif', imagesrcset: '/img/profile-cutout-160.avif 160w, /img/profile-cutout-480.avif 480w, /img/profile-cutout-768.avif 768w', imagesizes: '(min-width: 1024px) 33rem, (min-width: 640px) 28rem, 100vw', fetchpriority: 'high' }, injectTo: 'head' },
          { tag: 'script', children: "try{window.__contentReq=fetch('/api/content',{credentials:'same-origin'}).then(function(r){return r.ok&&(r.headers.get('content-type')||'').includes('json')?r.json():Promise.reject()})}catch(e){}", injectTo: 'head' },
        ]
        if (api) tags.unshift(
          { tag: 'link', attrs: { rel: 'dns-prefetch', href: api }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'preconnect', href: api, crossorigin: '' }, injectTo: 'head' },
        )
        return tags
      },
    },
  }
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

export default defineConfig(({ isSsrBuild, mode }) => {
  const api = (loadEnv(mode, process.cwd(), '').VITE_API_URL ?? '').replace(/\/$/, '')
  return {
    plugins: [react(), tailwindcss(), preloadFonts, earlyLoad(api), devSeo],
    server: { proxy },
    preview: { proxy },
    build: isSsrBuild
      ? { outDir: 'dist-ssr', copyPublicDir: false, rollupOptions: { input: 'src/entry-server.jsx', output: { entryFileNames: 'entry-server.js' } } }
      : {
          manifest: true,
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (id.includes('node_modules/react-dom') || id.includes('node_modules/react-router') || id.includes('node_modules/react/')) return 'react'
              },
            },
          },
        },
    ssr: isSsrBuild ? { noExternal: true } : {},
  }
})
