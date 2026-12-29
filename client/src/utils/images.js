import local from '../data/images.json'

const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/
const CLOUD_WIDTHS = [160, 480, 800, 1200, 1600]

// Uploaded Cloudinary images carry their size in a #WxH fragment.
function dimensions(src) {
  const match = /#(\d+)x(\d+)$/.exec(src)
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null
}

export function imageInfo(src = '') {
  const known = local[src]
  if (known) {
    const set = (ext) => known.widths.map((w) => `${known.key}-${w}.${ext} ${w}w`).join(', ')
    const fallback = known.widths.find((w) => w >= 800) ?? known.width
    return {
      src: `${known.key}-${fallback}.webp`,
      width: known.width,
      height: known.height,
      sources: [{ type: 'image/avif', srcSet: set('avif') }, { type: 'image/webp', srcSet: set('webp') }],
    }
  }
  const cloud = CLOUDINARY.exec(src)
  if (cloud) {
    const size = dimensions(src)
    const path = cloud[2].replace(/#.*$/, '')
    const at = (w) => `${cloud[1]}f_auto,q_auto,c_limit,w_${w}/${path}`
    const widths = size ? [...new Set([...CLOUD_WIDTHS.filter((w) => w < size.width), Math.min(size.width, 1600)])] : CLOUD_WIDTHS
    return { src: at(Math.min(800, widths.at(-1))), srcSet: widths.map((w) => `${at(w)} ${w}w`).join(', '), ...size }
  }
  return { src, ...dimensions(src) }
}
