const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

// One example value that has every field found anywhere in the input.
export function sampleOf(value) {
  if (Array.isArray(value)) return [value.map(sampleOf).reduce(union, undefined) ?? '']
  if (isObject(value)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, sampleOf(v)]))
  return value
}
function union(a, b) {
  if (a === undefined) return b
  if (Array.isArray(a)) return [union(a[0] === '' ? undefined : a[0], b?.[0]) ?? '']
  if (isObject(a)) return Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b ?? {})])].map((k) => [k, k in a ? union(a[k], b?.[k] ?? a[k]) : b[k]]))
  return a
}

export function blank(sample) {
  if (Array.isArray(sample)) return []
  if (isObject(sample)) return Object.fromEntries(Object.entries(sample).map(([k, v]) => [k, blank(v)]))
  if (typeof sample === 'number') return 0
  if (typeof sample === 'boolean') return false
  return ''
}

export const slugify = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Forces a saved value into the expected shape, so a missing field can never break a page.
export function conform(value, sample, fallback = blank(sample)) {
  if (Array.isArray(sample)) {
    if (!Array.isArray(value)) return fallback
    const items = value.map((item) => conform(item, sample[0]))
    // Give every listed item a unique identifier.
    for (const field of ['id', 'slug']) {
      if (!isObject(sample[0]) || !(field in sample[0])) continue
      const used = new Set()
      items.forEach((item, i) => {
        const base = slugify(item[field] || item.name || item.title || item.position) || `item-${i + 1}`
        let next = base
        for (let n = 2; used.has(next); n++) next = `${base}-${n}`
        used.add(next)
        item[field] = next
      })
    }
    return items
  }
  if (isObject(sample)) {
    if (!isObject(value)) return fallback
    return Object.fromEntries(Object.keys(sample).map((k) => [k, conform(value[k] ?? fallback?.[k], sample[k], fallback?.[k])]))
  }
  return typeof value === typeof sample ? value : fallback
}
