// Writes a ready-made HTML file for every public page, plus compressed copies of static files.
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { brotliCompressSync, constants, gzipSync } from 'node:zlib'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const ssr = join(root, 'dist-ssr')
const { render, fillTemplate, publicPaths, routeChunks, withPreloads, metaFor, withHead, sitemapXml, robotsTxt } = await import(pathToFileURL(join(ssr, 'entry-server.js')))

const manifest = JSON.parse(readFileSync(join(dist, '.vite', 'manifest.json'), 'utf8'))
const template = readFileSync(join(dist, 'index.html'), 'utf8')
writeFileSync(join(ssr, 'template.html'), template)

// Route chunks are preloaded alongside the main bundle.
const chunks = {}
for (const [key, source] of Object.entries(routeChunks)) {
  const entry = manifest[source]
  if (entry) chunks[key] = [entry.file, ...(entry.imports ?? []).map((i) => manifest[i]?.file)].filter((f) => f && !template.includes(f))
}
writeFileSync(join(ssr, 'chunks.json'), JSON.stringify(chunks))
rmSync(join(dist, '.vite'), { recursive: true, force: true })

for (const path of publicPaths()) {
  let page = await render(path)
  // A page that only exists in the other view is prerendered in that view.
  if (page.meta.status === 404) page = await render(path, {}, page.mode === 'job' ? 'freelance' : 'job')
  if (page.meta.status === 404) continue
  const html = withPreloads(fillTemplate(template, page), path, page.mode, chunks)
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  mkdirSync(join(file, '..'), { recursive: true })
  writeFileSync(file, html)
}
// Static hosts use these for /admin and for unknown addresses.
writeFileSync(join(dist, 'app.html'), withHead(template, metaFor('/admin').meta))
writeFileSync(join(dist, '404.html'), fillTemplate(template, await render('/404')))
writeFileSync(join(dist, 'sitemap.xml'), sitemapXml())
writeFileSync(join(dist, 'robots.txt'), robotsTxt())

function compress(dir) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name)
    if (statSync(file).isDirectory()) compress(file)
    else if (/\.(js|css|svg|html|json|xml|txt)$/.test(name) && statSync(file).size > 1024) {
      const body = readFileSync(file)
      writeFileSync(`${file}.br`, brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }))
      writeFileSync(`${file}.gz`, gzipSync(body, { level: 9 }))
    }
  }
}
compress(dist)
console.log('Prerendered public pages.')
