import { useMemo, useRef, useState } from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { cn } from '../utils/cn.js'
import { loadKey } from './Editor.jsx'
import { input, titleOf } from './Field.jsx'
import { labelOf, sectionNames, tabKeys, tabs } from './names.js'
import { fieldId } from './validate.js'

function walk(value, path, trail, tab, out) {
  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, [...path, i], item && typeof item === 'object' ? [...trail, titleOf(item, i)] : trail, tab, out))
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (k === 'id' || k === 'accentSoft' || k === 'layoutVersion' || k === 'enabledSections') continue
      const name = path[0] === 'copy' && path.at(-1) === 'sections' ? sectionNames[k] ?? labelOf(k) : labelOf(k)
      walk(v, [...path, k], [...trail, name], tab, out)
    }
  } else if (typeof value === 'string') {
    out.push({ tab, field: fieldId(path), title: trail.join(' › '), text: value })
  }
}

function indexOf(store) {
  const out = tabs.map((tab) => ({ tab, title: tab.title, text: tab.note ?? '' }))
  if (!store) return out
  const source = { ...store.published, ...store.drafts }
  for (const tab of tabs) {
    if (tab.custom) continue
    for (const key of tabKeys(tab)) {
      const value = loadKey(key, source)
      if (tab.fields) tab.fields.forEach((f) => walk(value[f], [key, f], [labelOf(f)], tab, out))
      else walk(value, [key], [labelOf(key)], tab, out)
    }
  }
  return out
}

export default function Search({ store, open }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const box = useRef(null)
  const searching = query.trim().length > 1
  const index = useMemo(() => (searching ? indexOf(store) : []), [searching, store])
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = searching ? index.filter((r) => words.every((w) => `${r.tab.title} ${r.title} ${r.text}`.toLowerCase().includes(w))).slice(0, 12) : []

  const pick = (r) => {
    setQuery('')
    box.current?.blur()
    open(r.tab.id, r.field)
  }
  const keys = (e) => {
    if (e.key === 'Escape') setQuery('')
    if (!results.length) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => (a + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length)
    }
    if (e.key === 'Enter') pick(results[Math.min(active, results.length - 1)])
  }

  return (
    <div className="relative min-w-0 flex-1" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setQuery('')}>
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden="true" />
      <input
        ref={box} type="search" role="combobox" aria-label="Search the admin panel" aria-expanded={searching} aria-controls="admin-results" aria-autocomplete="list"
        aria-activedescendant={results[active] ? `admin-result-${active}` : undefined}
        placeholder="Search content" className={cn(input, 'pl-9')} value={query} onKeyDown={keys}
        onChange={(e) => { setQuery(e.target.value); setActive(0) }}
      />
      {searching && (
        <ul id="admin-results" role="listbox" aria-label="Search results" className="absolute inset-x-0 top-full z-30 mt-1 max-h-96 overflow-y-auto rounded-lg border border-line-strong bg-card p-1 shadow-lift">
          {results.length ? results.map((r, i) => (
            <li key={`${r.tab.id}-${r.field ?? 'tab'}`} id={`admin-result-${i}`} role="option" aria-selected={i === active} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(r)} onMouseEnter={() => setActive(i)} className={cn('cursor-pointer rounded-md px-3 py-2', i === active && 'bg-sunken')}>
              <p className="truncate text-sm font-semibold text-ink">{r.field ? `${r.tab.title} › ${r.title}` : r.title}</p>
              {r.text && <p className="truncate text-xs text-body">{r.text}</p>}
            </li>
          )) : <li role="presentation" className="px-3 py-2 text-sm">Nothing matches “{query}”.</li>}
        </ul>
      )}
    </div>
  )
}
