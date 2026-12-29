const KEY = 'portfolio-preview'

// The admin panel places unsaved content here and opens the site in a frame with ?preview.
export function storePreview(saved) {
  sessionStorage.setItem(KEY, JSON.stringify(saved))
}

export function clearPreview() {
  sessionStorage.removeItem(KEY)
}

let active = false
export const isPreview = () => active

export function readPreview() {
  if (window.parent === window || !new URLSearchParams(window.location.search).has('preview')) return null
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY))
    active = Boolean(saved)
    return saved
  } catch {
    return null
  }
}
