// Colour maths and the ready-made combinations offered in the admin panel.
const HEX = /^#[0-9a-f]{6}([0-9a-f]{2})?$/i
export const isHex = (value) => HEX.test(value ?? '')

// #abc and #abcd are written out in full, so every colour can be measured.
export const fullHex = (value) => (/^#[0-9a-f]{3,4}$/i.test(value ?? '') ? `#${[...value.slice(1)].map((c) => c + c).join('')}` : value)

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const luminance = (hex) => {
  const [r, g, b] = channels(hex).map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export function contrast(a, b) {
  const [x, y] = [luminance(fullHex(a)), luminance(fullHex(b))].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
const mix = (a, b, share) => `#${channels(a).map((c, i) => Math.round(c * share + channels(b)[i] * (1 - share)).toString(16).padStart(2, '0')).join('')}`

const LIGHT_TEXT = '#ffffff'
const DARK_TEXT = '#0b1210'
// Text placed on an accent is black or white, whichever reads better.
export const textOn = (hex) => (contrast(hex, LIGHT_TEXT) >= contrast(hex, DARK_TEXT) ? LIGHT_TEXT : DARK_TEXT)

// The quiet tint behind icons follows its accent.
export const softLight = (accent) => mix(fullHex(accent), '#ffffff', 0.12)
export const softDark = (accent) => `${fullHex(accent).slice(0, 7)}1f`

const combo = (id, name, deep, light, dark) => ({
  id, name, deep,
  light: { accent: light, accentSoft: softLight(light) },
  dark: { accent: dark, accentSoft: softDark(dark) },
})

// `deep` fills the header, page openings and footer. The first accent is used on light areas, the second on deep ones.
export const palettes = [
  combo('navy', 'Navy and blue', '#0e1a33', '#2451d1', '#8fb2ff'),
  combo('emerald', 'Emerald and mint', '#143b2d', '#1d5a45', '#6fc3a1'),
  combo('indigo', 'Indigo and marigold', '#1d2556', '#3b49ad', '#f6bb45'),
  combo('ocean', 'Ocean and coral', '#0c3a4b', '#0e627b', '#ff9d80'),
  combo('plum', 'Plum and rose', '#45193e', '#8c2d6d', '#f3a3c1'),
  combo('rust', 'Rust and peach', '#5a2a17', '#9a3f1c', '#eb9a73'),
  combo('graphite', 'Graphite and lime', '#20241f', '#4d6610', '#c6e265'),
]

export const paletteOf = (theme) => palettes.find((p) => [[p.deep, theme.deep], [p.light.accent, theme.light.accent], [p.dark.accent, theme.dark.accent]].every(([a, b]) => a.toLowerCase() === fullHex(b)?.toLowerCase()))

// The CSS variables one view needs in one scheme.
export function themeVars(theme, scheme) {
  const { accent, accentSoft } = theme[scheme]
  return {
    '--deep-base': theme.deep,
    '--accent': accent,
    '--accent-soft': accentSoft,
    '--on-accent': isHex(fullHex(accent)) ? textOn(fullHex(accent)) : LIGHT_TEXT,
    '--deep-accent': theme.dark.accent,
  }
}
