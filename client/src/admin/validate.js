import { pages } from '../config/pages.js'
import { contrast } from '../utils/theme.js'

const LINK_KEY = /(url|src|image|photo|logo)$/i
const SAFE_LINK = /^($|\/(?![/\\])|https?:\/\/|mailto:)/i
const COLOR = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const REQUIRED = ['name', 'title', 'q', 'a', 'position', 'question', 'feedback', 'src', 'alt', 'label']

export const fieldId = (path) => path.join('-')

function check(value, path, parent) {
  const key = path.at(-1)
  const root = path[0]
  if (typeof value === 'number') return Number.isFinite(value) && value >= 0 ? '' : 'Enter a number of 0 or more.'
  if (typeof value !== 'string') return ''
  const text = value.trim()
  if (value.length > 5000) return 'Keep this under 5,000 characters.'
  if (typeof key === 'number') return text ? '' : 'Fill this in or remove it.'
  // Links inside a named group, such as seo.socialImage.job, are checked by the server too.
  if ((LINK_KEY.test(key) || LINK_KEY.test(String(path.at(-2)))) && !SAFE_LINK.test(value)) return 'Use a link starting with https:// or /'
  if (path[1] === 'theme' && ['accent', 'accentSoft', 'deep'].includes(key)) {
    if (!COLOR.test(value)) return 'Use a hex colour such as #1d5a45.'
    // Text must stay readable in every colour the admin picks.
    if (key === 'deep' && contrast(value, '#ffffff') < 7) return 'Too light for the white text on it. Pick a darker colour.'
    if (key === 'accent' && path[3] === 'light' && contrast(value, '#ffffff') < 4.5) return 'Too light to read on a white page. Pick a darker colour.'
    if (key === 'accent' && path[3] === 'dark' && contrast(value, '#141716') < 4.5) return 'Too dark to read on dark areas. Pick a lighter colour.'
    return ''
  }
  if (key === 'email' && root === 'config') return EMAIL.test(text) ? '' : 'Enter a valid email address.'
  if (key === 'siteUrl') return /^https?:\/\/[^\s/?#]+(\/[^\s?#]*)?$/i.test(value) ? '' : 'Enter a full address such as https://example.com'
  if (key === 'slug' && text && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(text)) return 'Use lowercase letters, numbers and hyphens.'
  if (key === 'to' && root === 'config' && text && !pages.some((p) => p.id === text) && !/^(\/(?!\/)|https?:\/\/|mailto:)/i.test(text)) return 'Use a page name, a path starting with / or an https:// link.'
  if (key === 'lastUpdated' && root === 'config' && text && Number.isNaN(Date.parse(text))) return 'Use a date such as 2026-12-28.'
  if (key === 'timeZone' && text) {
    try { new Intl.DateTimeFormat('en', { timeZone: text }) } catch { return 'Unknown time zone. Try Asia/Kolkata.' }
  }
  if (root === 'config' && path[1] === 'personalInformation' && key === 'name' && !text) return 'Enter your name.'
  // Items in a list need their main field filled in.
  if (typeof path.at(-2) === 'number' && REQUIRED.includes(key) && !text && root !== 'seo') return 'This field is required.'
  if (root === 'config' && path[1] === 'cta' && key === 'label') return ''
  if (root === 'projects' && key === 'summary' && !text) return 'Add a short summary.'
  if (root === 'github' && key === 'url' && !text) return 'Add the repository link.'
  if (root === 'config' && path[1] === 'cta' && key === 'to' && parent?.label && !text && parent.action !== 'resume') return 'Choose where this button goes.'
  return ''
}

// Returns { fieldId: message } for every problem in a content item.
export function validate(value, path = [], errors = {}, parent) {
  if (Array.isArray(value)) {
    value.forEach((item, i) => validate(item, [...path, i], errors, value))
    if (['projects', 'services'].includes(path[0]) && path.length === 1) {
      const seen = new Set()
      value.forEach((p, i) => {
        if (p.slug && seen.has(p.slug)) errors[fieldId([...path, i, 'slug'])] = 'Another item already uses this address.'
        seen.add(p.slug)
      })
    }
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) if (k !== 'id' && k !== 'enabledSections') validate(v, [...path, k], errors, value)
  } else {
    const error = check(value, path, parent)
    if (error) errors[fieldId(path)] = error
  }
  return errors
}
