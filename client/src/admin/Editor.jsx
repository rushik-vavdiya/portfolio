import { useEffect, useMemo, useState } from 'react'
import { Eye, RotateCcw, Save, Send, Undo2 } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import { pages } from '../config/pages.js'
import { api } from '../services/api.js'
import { defaults, legacySeo, resolve, samples } from '../services/portfolioService.js'
import { conform } from '../services/shape.js'
import { cn } from '../utils/cn.js'
import Field from './Field.jsx'
import { labelOf, sectionNames, tabKeys } from './names.js'
import Preview from './Preview.jsx'
import SeoEditor from './SeoEditor.jsx'
import ThemeEditor from './ThemeEditor.jsx'
import { moved, useSortable } from './Sortable.jsx'
import { validate } from './validate.js'

// Defaults can leave out optional fields, so every form field gets a value.
export const loadKey = (key, source) => (key === 'seo' && source.seo === undefined && source.config?.seo ? legacySeo(source.config.seo) : source[key] === undefined ? conform(defaults[key], samples[key], defaults[key]) : resolve(key, source[key]))

const action = 'max-sm:flex-1 max-sm:px-2 max-sm:[&_svg]:hidden'

function PageSections({ page, list, onChange }) {
  const own = list.filter((s) => page.sections.includes(s.id))
  const sort = useSortable(own.length, (from, to) => {
    const next = moved(own, from, to)
    let i = 0
    onChange(list.map((s) => (page.sections.includes(s.id) ? next[i++] : s)))
  })
  return (
    <div>
      <h2 className="mb-1 text-sm font-semibold text-ink">{page.label} page</h2>
      {page.id !== 'home' && own.some((s) => s.id === page.main && !s.enabled) && <p className="mb-1 text-xs text-faint">This page is hidden while {sectionNames[page.main]} is off.</p>}
      <ul ref={sort.list} className="divide-y divide-line">
        {own.map((s, i) => {
          const name = sectionNames[s.id] ?? s.id
          return (
            <li key={s.id} className={cn('flex items-center gap-1.5 py-1.5', sort.itemClass(i))}>
              {own.length > 1 && sort.handle(i, name)}
              <label className="flex min-h-10 min-w-0 flex-1 cursor-pointer items-center gap-3 text-sm text-ink">
                <input type="checkbox" className="size-4 shrink-0 accent-[var(--accent)]" checked={s.enabled} onChange={() => onChange(list.map((x) => (x.id === s.id ? { ...x, enabled: !x.enabled } : x)))} />
                <span className="truncate">{name}</span>
              </label>
              {own.length > 1 && sort.arrows(i, name)}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Sections({ value, onChange }) {
  const [mode, setMode] = useState('job')
  return (
    <div>
      <div role="group" aria-label="View" className="mb-4 inline-flex gap-1 rounded-md border border-line-strong p-0.5">
        {['job', 'freelance'].map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={cn('min-h-10 cursor-pointer rounded px-4 text-sm font-semibold', mode === m ? 'bg-ink text-paper' : 'text-body hover:text-ink')}>{labelOf(m)}</button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {pages.filter((page) => value[mode].some((s) => page.sections.includes(s.id))).map((page) => (
          <div key={`${mode}-${page.id}`} className="card p-4">
            <PageSections page={page} list={value[mode]} onChange={(next) => onChange({ ...value, [mode]: next })} />
          </div>
        ))}
      </div>
    </div>
  )
}

// Edits the content items shown on one tab.
export default function Editor({ tab, store, onStore, onDirty, focus: initialFocus }) {
  const keys = tabKeys(tab)
  const working = useMemo(() => ({ ...store.published, ...store.drafts }), [store])
  const load = (source) => Object.fromEntries(keys.map((key) => [key, loadKey(key, source)]))
  const [base, setBase] = useState(() => load(working))
  const [draft, setDraft] = useState(base)
  const [status, setStatus] = useState('')
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [checked, setChecked] = useState(false)
  const [focus, setFocus] = useState(initialFocus)
  const [previewing, setPreviewing] = useState(false)

  const changed = keys.filter((key) => draft[key] !== base[key] && JSON.stringify(draft[key]) !== JSON.stringify(base[key]))
  const dirty = changed.length > 0
  const pending = keys.filter((key) => key in store.drafts)
  const unpublished = keys.filter((key) => changed.includes(key) || pending.includes(key))

  const errors = useMemo(() => {
    const all = {}
    for (const key of keys) {
      if (tab.fields) tab.fields.forEach((f) => validate(draft[key][f], [key, f], all, draft[key]))
      else if (tab.custom !== 'sections') validate(draft[key], [key], all)
    }
    return all
  }, [draft, tab])
  const errorCount = Object.keys(errors).length

  const context = useMemo(() => ({
    projects: draft.projects ?? resolve('projects', working.projects),
    errors: checked ? errors : {},
    focus,
    collapsed: keys.length > 1 || (tab.fields?.length ?? 0) > 2,
  }), [draft.projects, working.projects, checked, errors, focus, keys.length, tab])

  useEffect(() => {
    onDirty(dirty)
    const warn = (e) => dirty && e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => {
      window.removeEventListener('beforeunload', warn)
      onDirty(false)
    }
  }, [dirty, onDirty])

  // Opens the way to a field and moves the cursor into it.
  useEffect(() => {
    if (!focus) return
    let tries = 0
    const start = document.activeElement
    const timer = setInterval(() => {
      // Leave the cursor alone if the admin has already moved elsewhere.
      if (document.activeElement !== start && document.activeElement !== document.body) return (clearInterval(timer), setFocus(null))
      const node = document.getElementById(focus)
      if (node || ++tries > 20) {
        clearInterval(timer)
        node?.scrollIntoView({ block: 'center' })
        node?.focus({ preventScroll: true })
        setFocus(null)
      }
    }, 30)
    return () => clearInterval(timer)
  }, [focus])

  const update = (key, value) => {
    setDraft((d) => ({ ...d, [key]: value }))
    setStatus('')
  }

  const ready = () => {
    setChecked(true)
    if (!errorCount) return true
    setFailed(true)
    setStatus(tab.custom === 'seo' ? Object.values(errors)[0] : `Fix ${errorCount} ${errorCount === 1 ? 'field' : 'fields'} before saving.`)
    setFocus(Object.keys(errors)[0])
    return false
  }

  const run = async (work, done) => {
    setBusy(true)
    setFailed(false)
    setFocus(null)
    try {
      const next = await work()
      onStore(next)
      const fresh = load({ ...next.published, ...next.drafts })
      setBase(fresh)
      setDraft(fresh)
      setChecked(false)
      setStatus(done)
    } catch (error) {
      // Some items may have been saved before the failure.
      await api('/admin/content').then((next) => {
        onStore(next)
        setBase(load({ ...next.published, ...next.drafts }))
      }, () => {})
      setFailed(true)
      setStatus(error.message)
    }
    setBusy(false)
  }

  const clone = () => ({ published: { ...store.published }, drafts: { ...store.drafts }, updated: { ...store.updated }, drafted: { ...store.drafted } })

  const saveDraft = () => ready() && run(async () => {
    const next = clone()
    for (const key of changed) {
      const { updatedAt } = await api(`/admin/drafts/${key}`, { method: 'PUT', body: { value: draft[key] } })
      next.drafts[key] = draft[key]
      next.drafted[key] = updatedAt
    }
    return next
  }, 'Draft saved. Visitors still see the published version.')

  const publish = () => ready() && run(async () => {
    const next = clone()
    for (const key of unpublished) {
      const { updatedAt } = await api(`/admin/content/${key}`, { method: 'PUT', body: { value: draft[key] } })
      next.published[key] = draft[key]
      next.updated[key] = updatedAt
      delete next.drafts[key]
      delete next.drafted[key]
    }
    return next
  }, 'Published. The live site now shows these changes.')

  const discard = () => {
    if (!window.confirm('Discard your unsaved changes and the saved draft?')) return
    run(async () => {
      const next = clone()
      for (const key of pending) {
        await api(`/admin/drafts/${key}`, { method: 'DELETE' })
        delete next.drafts[key]
        delete next.drafted[key]
      }
      return next
    }, 'Changes discarded.')
  }

  const reset = () => {
    const what = tab.key === 'config' ? 'all site settings (views, sections, profile, buttons and theme)' : `everything on "${tab.title}"`
    if (!window.confirm(`Reset ${what} to the built-in content? This is published straight away.`)) return
    run(async () => {
      const next = clone()
      for (const key of keys) {
        await api(`/admin/content/${key}`, { method: 'DELETE' })
        for (const part of Object.values(next)) delete part[key]
      }
      return next
    }, 'Reset to the built-in content.')
  }

  const state = dirty ? 'Unsaved changes' : pending.length ? 'Draft, not published' : 'Published'

  return (
    <div>
      {tab.key === 'config' && pending.length > 0 && (
        <p className="mb-6 rounded-md border border-line-strong bg-sunken p-3 text-sm text-ink">Site settings share one draft. Publishing or discarding here applies to every tab under Site.</p>
      )}
      <div className="space-y-6">
        {tab.custom === 'sections' ? (
          <Sections value={draft.config.enabledSections} onChange={(next) => update('config', { ...draft.config, enabledSections: next })} />
        ) : tab.custom === 'seo' ? (
          <SeoEditor value={draft.seo} saved={working} onChange={(next) => update('seo', next)} />
        ) : tab.fields ? (
          tab.fields.map((field) => field === 'theme' ? (
            <ThemeEditor key={field} value={draft.config.theme} sample={samples.config.theme} onChange={(theme) => update('config', { ...draft.config, theme })} context={context} />
          ) : (
            <div key={field} className={typeof samples.config[field] === 'object' ? '' : 'card p-4'}>
              <Field value={draft.config[field]} sample={samples.config[field]} onChange={(next) => update('config', { ...draft.config, [field]: next })} path={['config', field]} context={context} label={field === 'cta' ? 'Buttons' : labelOf(field)} />
            </div>
          ))
        ) : (
          keys.map((key) => (
            <div key={key} className={Array.isArray(samples[key]) ? 'card p-4' : ''}>
              <Field value={draft[key]} sample={samples[key]} onChange={(next) => update(key, next)} path={[key]} context={context} label={labelOf(key)} />
            </div>
          ))
        )}
      </div>

      <div className="mt-8 flex justify-end">
        <button type="button" onClick={reset} disabled={busy} className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-ink hover:text-danger"><RotateCcw className="size-4" aria-hidden="true" />Reset to default</button>
      </div>

      <div className="sticky bottom-0 z-10 mt-4 border-t border-line bg-paper py-2 sm:py-3">
        <div className="flex gap-2 sm:flex-wrap sm:items-center">
          <Button className={action} onClick={publish} icon={Send} disabled={!unpublished.length || busy}>{busy ? 'Working…' : 'Publish'}</Button>
          <Button className={action} variant="secondary" onClick={saveDraft} icon={Save} disabled={!dirty || busy}>Save draft</Button>
          <Button className={action} variant="secondary" onClick={() => setPreviewing(true)} icon={Eye} disabled={busy}>Preview</Button>
        </div>
        <div className="mt-1 flex items-center justify-between gap-3">
          <p role="status" className={cn('py-1 text-sm', failed ? 'font-medium text-danger' : 'text-body')}>
            <span className={cn('mr-2 inline-block size-2 rounded-full', dirty ? 'bg-danger' : pending.length ? 'bg-accent' : 'bg-success')} aria-hidden="true" />
            {status || state}
          </p>
          {unpublished.length > 0 && <button type="button" onClick={discard} disabled={busy} className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 text-sm font-semibold text-ink underline"><Undo2 className="size-4" aria-hidden="true" />Discard</button>}
        </div>
      </div>

      {previewing && <Preview content={{ ...working, ...draft }} path={tab.preview} mode={tab.mode} onClose={() => setPreviewing(false)} />}
    </div>
  )
}
