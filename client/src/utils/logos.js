import astrix from '../assets/logos/logo-astrix.svg?raw'
import rv from '../assets/logos/logo-rv.svg?raw'
import { fullHex, isHex } from './theme.js'

// The built-in logos have one coloured part, which follows the theme. Uploaded logos are left alone.
const builtIn = { '/logo-rv.svg': [rv, '#1d5a45'], '/favicon.svg': [rv, '#1d5a45'], '/logo-astrix.svg': [astrix, '#b4471c'] }

export function logoSvg(src, accent) {
  const [svg, color] = builtIn[src] ?? []
  return svg && svg.replaceAll(color, isHex(fullHex(accent)) ? accent : color)
}

export function logoIcon(src, accent) {
  const svg = logoSvg(src, accent)
  return svg ? `data:image/svg+xml,${encodeURIComponent(svg)}` : src
}
