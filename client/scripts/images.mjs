// Builds responsive AVIF and WebP copies of the local photos in public/.
// Run `npm run images` after adding or replacing a JPG or PNG.
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))
const pub = join(root, 'public')
const out = join(pub, 'img')
const WIDTHS = [160, 480, 800, 1200, 1440, 1920]

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    // Social preview images are only read by crawlers.
    if (path === out || path === join(pub, 'og')) return []
    if (statSync(path).isDirectory()) return walk(path)
    return /\.(jpe?g|png)$/i.test(name) ? [path] : []
  })
}

const manifest = {}
for (const file of walk(pub)) {
  const rel = relative(pub, file).split(sep).join('/')
  const key = rel.replace(/\.[^.]+$/, '')
  const { width, height } = await sharp(file).metadata()
  // Screenshots are full of small text, so they are compressed less than photos.
  const sharpText = rel.startsWith('projects/')
  const widths = [...new Set([...WIDTHS.filter((w) => w < width), width])]
  mkdirSync(join(out, key, '..'), { recursive: true })
  for (const w of widths) {
    const resized = sharp(file).resize({ width: w })
    await resized.clone().avif({ quality: sharpText ? 62 : 50, effort: 5, chromaSubsampling: sharpText ? '4:4:4' : '4:2:0' }).toFile(join(out, `${key}-${w}.avif`))
    await resized.clone().webp({ quality: sharpText ? 84 : 72 }).toFile(join(out, `${key}-${w}.webp`))
  }
  manifest[`/${rel}`] = { key: `/img/${key}`, width, height, widths }
  console.log(`${rel}: ${widths.join(', ')}`)
}
writeFileSync(join(root, 'src', 'data', 'images.json'), JSON.stringify(manifest))
