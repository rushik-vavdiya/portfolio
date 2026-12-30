import { useEffect, useState } from 'react'
import { ChevronDown, Plus, Trash2, Upload } from 'lucide-react'
import { icons } from '../components/common/icons.js'
import { api, API_BASE } from '../services/api.js'
import { blank } from '../services/shape.js'
import { cn } from '../utils/cn.js'
import { hints, labelOf, sectionNames } from './names.js'
import { iconButton, moved, useSortable } from './Sortable.jsx'
import { fieldId } from './validate.js'

export { iconButton }
export const input = 'block w-full rounded-md border border-control bg-paper px-3 py-2.5 text-base text-ink focus:border-accent aria-[invalid=true]:border-danger sm:text-sm'
export const assetUrl = (src) => (src?.startsWith('/api/') ? API_BASE + src : src)

const LONG = ['signs', 'headline', 'proof', 'idealFor', 'text', 'message', 'description', 'summary', 'overview', 'solution', 'problem', 'lead', 'intro', 'answer', 'a', 'feedback', 'detail', 'heroDescription', 'messagePlaceholder', 'note', 'example', 'fit']
const IMAGE = ['image', 'photo', 'logo', 'src']

function choices(path, projects) {
  const key = path.at(-1)
  if (key === 'icon') return Object.keys(icons).map((v) => [v, labelOf(v)])
  if (path[0] === 'copy') return null
  if (key === 'scene' && path[0] === 'services') return [['store', 'Online shop'], ['redesign', 'Old page to new page'], ['code', 'Code editor'], ['checkout', 'Cart and payment'], ['market', 'Market stalls'], ['stack', 'Three layers'], ['website', 'Website and phone'], ['booking', 'Calendar and route'], ['business', 'Dashboard'], ['reports', 'Chart and table'], ['connect', 'Connected services'], ['chat', 'Chatbot'], ['live', 'Live update'], ['speed', 'Speed gauge'], ['care', 'Shield and checks']]
  if (key === 'scene') return [['store', 'Online shop'], ['booking', 'Calendar and route'], ['business', 'Dashboard'], ['connect', 'Connected services']]
  if (key === 'demo') return [['', 'Shield'], ['race', 'Two people booking at once'], ['tests', 'Tests passing'], ['apps', 'Apps sharing one codebase'], ['live', 'Web app and API'], ['payment', 'Payment checked twice'], ['trade', 'Trade documents and languages']]
  if (key === 'visual') return [['booking', 'Booking'], ['commerce', 'Commerce'], ['erp', 'Dashboard'], ['finance', 'Finance']]
  if (key === 'activeMode') return [['job', 'Full-time'], ['freelance', 'Freelance']]
  if (key === 'defaultScheme') return [['light', 'Light'], ['dark', 'Dark']]
  if (path.at(-2) === 'heroVisual') return [['portrait', 'Your photo, drawn live, or embroidered initials'], ['studio', 'Website on a laptop and phone (animated)'], ['launch', 'What your software does (animated)']]
  if (key === 'action') return [['', 'Open a link'], ['resume', 'Download resume']]
  if (key === 'project') return [['', 'None'], ...projects.map((p) => [p.slug, p.name])]
  return null
}

export function UploadButton({ accept, onDone }) {
  const [state, setState] = useState('')
  const [failed, setFailed] = useState(false)
  const pick = async (event) => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    setFailed(false)
    if (file.size > 6 * 1024 * 1024) {
      setFailed(true)
      return setState('Files can be up to 6 MB.')
    }
    setState('Uploading…')
    const body = new FormData()
    body.append('file', file)
    try {
      onDone((await api('/admin/upload', { method: 'POST', body })).url)
      setState('')
    } catch (error) {
      setFailed(true)
      setState(error.message)
    }
  }
  return (
    <span className="flex flex-wrap items-center gap-3">
      <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-line-strong bg-card px-3 text-sm font-semibold text-ink hover:border-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
        <Upload className="size-4" aria-hidden="true" />Upload
        <input type="file" accept={accept} onChange={pick} className="sr-only" />
      </label>
      <span role="status" className={cn('text-xs', failed && 'text-danger')}>{state}</span>
    </span>
  )
}

function Scalar({ value, onChange, path, context, label }) {
  const key = path.at(-1)
  const id = fieldId(path)
  const error = context.errors?.[id]
  if (typeof value === 'boolean') {
    return (
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold text-ink">
        <input id={id} type="checkbox" className="size-4 accent-[var(--accent)]" checked={value} onChange={(e) => onChange(e.target.checked)} />{label}
      </label>
    )
  }
  const options = choices(path, context.projects)
  const isCopy = path[0] === 'copy'
  const isImage = !isCopy && IMAGE.includes(key)
  const isResume = key === 'url' && path.at(-2) === 'resume'
  const isColor = path[1] === 'theme' && ['accent', 'accentSoft', 'deep'].includes(key)
  const hint = (!isCopy || key === 'timeZone') && typeof key === 'string' ? hints[key] : ''
  const common = {
    id,
    className: input,
    value,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
    'aria-label': label ? undefined : `${labelOf(path.at(-2))} ${key + 1}`,
    onChange: (e) => onChange(typeof value === 'number' ? Number(e.target.value) : e.target.value),
  }
  const long = typeof value === 'string' && (LONG.includes(key) || LONG.includes(path.at(-2)) || value.length > 90)

  let control
  if (options) {
    const all = options.some(([v]) => v === value) ? options : [...options, [value, value || 'None']]
    control = <select {...common}>{all.map(([v, text]) => <option key={v} value={v}>{text}</option>)}</select>
  } else if (typeof value === 'number') control = <input {...common} type="number" min="0" />
  else if (key === 'lastUpdated' && !isCopy) control = <input {...common} type="date" />
  else if (long) control = <textarea {...common} rows={3} />
  else control = <input {...common} type={key === 'email' && path[0] === 'config' ? 'email' : 'text'} />

  return (
    <div className="min-w-0">
      {label && <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">{label}</label>}
      {isColor ? (
        <div className="flex gap-2">
          <input type="color" aria-label={`${label} picker`} value={/^#[0-9a-f]{6}/i.test(value) ? value.slice(0, 7) : '#000000'} onChange={(e) => onChange(e.target.value + (value.length === 9 ? value.slice(7) : ''))} className="h-11 w-14 shrink-0 cursor-pointer rounded-md border border-control bg-paper p-1" />
          {control}
        </div>
      ) : control}
      {error ? <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">{error}</p> : hint && <p id={`${id}-hint`} className="mt-1.5 text-xs text-faint">{hint}</p>}
      {(isImage || isResume) && (
        <div className="mt-2 flex flex-wrap items-center gap-3">
          {isImage && value && <img src={assetUrl(value)} alt="" className="h-20 w-32 rounded-md border border-line bg-sunken object-contain" />}
          <UploadButton accept={isResume ? 'application/pdf' : 'image/png,image/jpeg,image/webp'} onDone={onChange} />
          {isResume && value && <a href={assetUrl(value)} target="_blank" rel="noreferrer" className="text-sm font-semibold text-ink underline">Open file</a>}
          {value && <button type="button" onClick={() => onChange('')} className="min-h-10 cursor-pointer text-sm font-semibold text-ink underline">Remove</button>}
        </div>
      )}
    </div>
  )
}

export const titleOf = (item, i) => item.name || item.title || item.label || item.q || item.position || item.question || item.claim || item.before || item.layer || item.alt || item.slug || `Item ${i + 1}`
const thumbOf = (item) => item.image || item.src || item.logo || ''

// True when a path lies inside `prefix`.
const inside = (target, prefix) => target?.startsWith(`${prefix}-`)
const hasError = (errors, prefix) => Object.keys(errors ?? {}).some((k) => inside(k, prefix))

function List({ value, sample, onChange, path, context, label }) {
  const objects = sample !== null && typeof sample === 'object'
  const [open, setOpen] = useState(-1)
  const prefix = fieldId(path)
  const set = (i, next) => onChange(value.map((v, x) => (x === i ? next : v)))
  const sort = useSortable(value.length, (from, to) => {
    setOpen(-1)
    onChange(moved(value, from, to))
  })

  useEffect(() => {
    if (objects && inside(context.focus, prefix)) setOpen(Number(context.focus.slice(prefix.length + 1).split('-')[0]))
  }, [context.focus, prefix, objects])

  const remove = (i, name) => (
    <button type="button" className={cn(iconButton, 'hover:border-danger hover:text-danger')} onClick={() => window.confirm(`Remove "${name}"?`) && (setOpen(-1), onChange(value.filter((_, x) => x !== i)))} aria-label={`Remove ${name}`}><Trash2 className="size-4" aria-hidden="true" /></button>
  )

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold text-ink">{label} <span className="font-normal text-faint">({value.length})</span></legend>
      {hints[path.at(-1)] && path[0] !== 'copy' && <p className="mb-2 text-xs text-faint">{hints[path.at(-1)]}</p>}
      {!value.length && <p className="rounded-md border border-dashed border-line-strong p-4 text-sm text-faint">Nothing here yet.</p>}
      <ul ref={sort.list} className="space-y-2">
        {value.map((item, i) => {
          const name = objects ? titleOf(item, i) : item || `item ${i + 1}`
          const bad = objects && hasError(context.errors, `${prefix}-${i}`)
          return objects ? (
            <li key={i} className={cn('rounded-lg border bg-card', bad ? 'border-danger' : 'border-line', sort.itemClass(i))}>
              <div className="flex flex-wrap items-center gap-1.5 p-2 sm:flex-nowrap">
                {sort.handle(i, name)}
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-10 min-w-0 flex-1 basis-40 cursor-pointer items-center gap-3 px-1 text-left text-sm font-semibold text-ink">
                  {thumbOf(item) && <img src={assetUrl(thumbOf(item))} alt="" className="h-9 w-14 shrink-0 rounded border border-line object-cover object-top" />}
                  <span className="truncate">{name}</span>
                  {bad && <span className="shrink-0 text-xs text-danger">Needs attention</span>}
                  <ChevronDown className={cn('ml-auto size-4 shrink-0 transition-transform', open === i && 'rotate-180')} aria-hidden="true" />
                </button>
                <div className="ml-auto flex gap-1.5">{sort.arrows(i, name)}{remove(i, name)}</div>
              </div>
              {open === i && <div className="border-t border-line p-4"><Field value={item} sample={sample} onChange={(next) => set(i, next)} path={[...path, i]} context={context} /></div>}
            </li>
          ) : (
            <li key={i} className={cn('flex flex-wrap items-start gap-1.5 rounded-md sm:flex-nowrap', sort.itemClass(i))}>
              {sort.handle(i, name)}
              <div className="min-w-0 flex-1 basis-48"><Scalar value={item} onChange={(next) => set(i, next)} path={[...path, i]} context={context} /></div>
              <div className="ml-auto flex gap-1.5">{sort.arrows(i, name)}{remove(i, name)}</div>
            </li>
          )
        })}
      </ul>
      <button type="button" onClick={() => { onChange([...value, blank(sample)]); setOpen(value.length) }} className="mt-3 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-dashed border-line-strong px-4 text-sm font-semibold text-ink hover:border-accent">
        <Plus className="size-4" aria-hidden="true" />Add
      </button>
    </fieldset>
  )
}

function Group({ label, prefix, context, startOpen, children }) {
  const [open, setOpen] = useState(startOpen)
  useEffect(() => {
    if (inside(context.focus, prefix)) setOpen(true)
  }, [context.focus, prefix])
  const bad = hasError(context.errors, prefix)
  return (
    <div className={cn('rounded-lg border', bad ? 'border-danger' : 'border-line')}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 px-4 text-left text-sm font-semibold text-ink">
        <span>{label}{bad && <span className="ml-2 text-xs text-danger">Needs attention</span>}</span>
        <ChevronDown className={cn('size-4 shrink-0 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>
      {open && <div className="border-t border-line p-4">{children}</div>}
    </div>
  )
}

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const isShort = (v, k) => (typeof v === 'string' && v.length <= 60 && !LONG.includes(k) && !IMAGE.includes(k)) || typeof v === 'number'

// Builds a form from the shape of the content, so every section is editable.
export default function Field({ value, sample, onChange, path, context, label }) {
  if (Array.isArray(sample)) return <List value={value} sample={sample[0]} onChange={onChange} path={path} context={context} label={label ?? labelOf(path.at(-1))} />
  if (isObject(sample)) {
    const keys = Object.keys(sample).filter((k) => k !== 'id' && k !== 'layoutVersion')
    if (['projects', 'services'].includes(path[0]) && path.length === 2) keys.sort((a, b) => (b === 'name') - (a === 'name'))
    const body = (
      <div className="grid gap-4 sm:grid-cols-2">
        {keys.map((k) => {
          const child = path[0] === 'copy' && path.at(-1) === 'sections' ? sectionNames[k] ?? labelOf(k) : path[0] === 'config' && k === 'cta' ? 'Buttons' : path[0] === 'copy' && k === 'action' ? 'Button label' : labelOf(k)
          return (
            <div key={k} className={cn('min-w-0', !isShort(sample[k], k) && 'sm:col-span-2')}>
              <Field value={value[k]} sample={sample[k]} onChange={(next) => onChange({ ...value, [k]: next })} path={[...path, k]} context={context} label={child} />
            </div>
          )
        })}
      </div>
    )
    if (!label) return body
    const size = JSON.stringify(sample).length
    const top = path.length === 1 || (path[0] === 'config' && path.length === 2)
    return <Group label={label} prefix={fieldId(path)} context={context} startOpen={top ? !context.collapsed : size < 400 && path[0] !== 'copy'}>{body}</Group>
  }
  return <Scalar value={value} onChange={onChange} path={path} context={context} label={label} />
}
