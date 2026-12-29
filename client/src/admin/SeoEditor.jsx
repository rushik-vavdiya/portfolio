import { useMemo, useState } from 'react'
import { pages } from '../config/pages.js'
import { API_BASE } from '../services/api.js'
import { servicePath } from '../utils/services.js'
import { buildPortfolio } from '../services/portfolioService.js'
import { cn } from '../utils/cn.js'
import { blankEntry, fallbackEntry, findRoute, pageMeta, siteUrl, storedEntry } from '../utils/seo.js'
import { input, UploadButton } from './Field.jsx'

const VIEWS = { job: 'Full-time', freelance: 'Freelance' }
const preview = (src) => (src?.startsWith('/api/') ? API_BASE + src : src)

function Text({ id, label, value, onChange, placeholder, limit, shown, rows, hint, error }) {
  const Control = rows ? 'textarea' : 'input'
  // Count what search engines will actually receive.
  const length = (shown ?? value).length
  const over = limit && length > limit
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label>
        {limit && <span id={`${id}-count`} className={cn('text-xs tabular-nums', over ? 'font-semibold text-danger' : 'text-faint')}>{length} / {limit}{over && ' · may be cut off'}</span>}
      </div>
      <Control id={id} rows={rows} className={input} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={[limit && `${id}-count`, (hint || error) && `${id}-hint`].filter(Boolean).join(' ') || undefined} />
      {(error || hint) && <p id={`${id}-hint`} className={cn('mt-1 text-xs', error ? 'text-danger' : 'text-faint')}>{error || hint}</p>}
    </div>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold text-ink">
      <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={checked} onChange={(e) => onChange(e.target.checked)} />{label}
    </label>
  )
}

function ImageField({ id, label, value, onChange, fallback }) {
  return (
    <div>
      <Text id={id} label={label} value={value} onChange={onChange} placeholder={fallback} error={/^($|\/(?![/\\])|https?:\/\/)/i.test(value) ? '' : 'Use a link starting with https:// or /'} />
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <UploadButton accept="image/png,image/jpeg,image/webp" onDone={onChange} />
        {value && <button type="button" onClick={() => onChange('')} className="min-h-10 cursor-pointer text-sm font-semibold text-ink underline">Remove</button>}
        <span className="text-xs text-faint">Best at 1200 × 630.</span>
      </div>
    </div>
  )
}

const clip = (text, n) => (text.length > n ? `${text.slice(0, n - 1).trimEnd()}…` : text)

function Previews({ meta, image }) {
  let host = meta.canonical
  let trail = ''
  try {
    const u = new URL(meta.canonical)
    host = u.host
    trail = u.pathname.split('/').filter(Boolean).join(' › ')
  } catch { /* shown as typed */ }
  return (
    <div className="space-y-5">
      <section aria-label="Google result preview">
        <h3 className="mb-2 text-sm font-semibold text-ink">Google preview</h3>
        <div className="rounded-lg border border-line bg-white p-4 font-[Arial,sans-serif]">
          <p className="truncate text-sm text-[#202124]">{meta.siteName}</p>
          <p className="truncate text-xs text-[#4d5156]">{host}{trail && ` › ${trail}`}</p>
          <p className="mt-1.5 text-xl leading-snug text-[#1a0dab]">{clip(meta.title, 60)}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#4d5156]">{clip(meta.description, 160)}</p>
        </div>
        {!meta.index && <p className="mt-2 text-xs font-semibold text-danger">This page is hidden from search engines.</p>}
      </section>
      <section aria-label="Social card preview">
        <h3 className="mb-2 text-sm font-semibold text-ink">Social preview</h3>
        <div className="overflow-hidden rounded-lg border border-line bg-card">
          {image ? <img src={preview(image)} alt="" className="aspect-[1200/630] w-full object-cover" /> : <div className="flex aspect-[1200/630] items-center justify-center bg-sunken text-sm">No image</div>}
          <div className="border-t border-line p-3">
            <p className="truncate text-xs uppercase text-faint">{host}</p>
            <p className="mt-1 line-clamp-1 text-sm font-semibold text-ink">{meta.title}</p>
            <p className="line-clamp-2 text-xs">{meta.description}</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function SeoEditor({ value, saved, onChange }) {
  const base = useMemo(() => buildPortfolio(saved), [saved])
  const portfolio = useMemo(() => ({ config: base.config, content: { ...base.content, seo: value } }), [base, value])
  const [path, setPath] = useState('/')
  const [mode, setMode] = useState(base.config.activeMode)

  const options = [
    ...pages.map((p) => ({ path: p.path, label: p.label })),
    ...base.content.projects.map((p) => ({ path: `/projects/${p.slug}`, label: `Project: ${p.name}` })),
    ...base.content.services.map((s) => ({ path: servicePath(s), label: `Service: ${s.name}` })),
  ]
  const route = findRoute(portfolio.content, portfolio.config, path, mode)
  const set = (patch) => onChange({ ...value, ...patch })
  const siteError = /^https?:\/\/[^\s/?#]+(\/[^\s?#]*)?$/i.test(value.siteUrl) ? '' : 'Enter a full address such as https://example.com'
  const site = siteUrl(value)

  let body = <p className="rounded-lg border border-line bg-sunken p-4 text-sm">This page is switched off in the {VIEWS[mode]} view. Turn it on under Sections to edit its SEO.</p>
  if (route) {
    const entry = storedEntry(value, route, mode)
    const auto = fallbackEntry(portfolio, route, path, mode)
    const meta = pageMeta(portfolio, path, mode)
    const update = (patch) => {
      const next = { ...entry, ...patch }
      const list = route.project ? 'projects' : route.service ? 'services' : ''
      if (list) {
        const { slug } = route.project ?? route.service
        const current = value[list].find((p) => p.slug === slug) ?? { slug, job: blankEntry(), freelance: blankEntry() }
        const others = value[list].filter((p) => p.slug !== slug && base.content[list].some((x) => x.slug === p.slug))
        set({ [list]: [...others, { ...current, [mode]: next }] })
      } else {
        const id = route.page.id
        set({ pages: { ...value.pages, [id]: { ...value.pages[id], [mode]: next } } })
      }
    }
    const canonicalError = entry.canonicalUrl && !/^(https?:\/\/|\/(?!\/))/i.test(entry.canonicalUrl) ? 'Start with / or https://' : ''
    body = (
      <div className="grid gap-8 xl:grid-cols-2">
        <div className="space-y-4">
          <Text id="seo-title" label="Title" value={entry.title} onChange={(title) => update({ title })} placeholder={auto.title} limit={60} shown={meta.title} hint="{brand} inserts the name of this view." />
          <Text id="seo-description" label="Meta description" rows={3} value={entry.description} onChange={(description) => update({ description })} placeholder={auto.description} limit={160} shown={meta.description} />
          <Text id="seo-keywords" label="Keywords" rows={2} value={entry.keywords} onChange={(keywords) => update({ keywords })} placeholder={auto.keywords || 'Comma separated'} limit={255} shown={meta.keywords} />
          <Text id="seo-canonical" label="Canonical URL" value={entry.canonicalUrl} onChange={(canonicalUrl) => update({ canonicalUrl })} placeholder={auto.canonical} error={canonicalError} hint="Leave empty to use this page's address on your site URL." />
          <ImageField id="seo-image" label="Social image (Open Graph and Twitter)" value={entry.image} onChange={(image) => update({ image })} fallback={auto.image} />
          <Toggle label="Let search engines index this page" checked={entry.index} onChange={(index) => update({ index })} />
        </div>
        <Previews meta={meta} image={entry.image || auto.image} />
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <fieldset className="space-y-4 rounded-lg border border-line p-4">
        <legend className="px-1 text-sm font-semibold text-accent">Whole site</legend>
        <Text id="seo-siteUrl" label="Site URL" value={value.siteUrl} onChange={(siteUrl) => set({ siteUrl })} error={siteError} hint="Used for canonical links, the sitemap and social previews." />
        <div className="grid gap-4 sm:grid-cols-2">
          {Object.entries(VIEWS).map(([id, name]) => (
            <div key={id}>
              <ImageField id={`seo-social-${id}`} label={`Default social image, ${name}`} value={value.socialImage[id]} onChange={(src) => set({ socialImage: { ...value.socialImage, [id]: src } })} />
              {value.socialImage[id] && <img src={preview(value.socialImage[id])} alt="" className="mt-2 aspect-[1200/630] w-40 rounded border border-line object-cover" />}
            </div>
          ))}
        </div>
        <Text id="seo-twitter" label="X / Twitter handle" value={value.twitterHandle} onChange={(twitterHandle) => set({ twitterHandle })} placeholder="@yourhandle" />
        <Toggle label="Let search engines index the site" checked={value.allowIndexing} onChange={(allowIndexing) => set({ allowIndexing })} />
        <p className="text-xs text-faint">
          The admin panel is never indexed. See <a className="underline" href="/sitemap.xml" target="_blank" rel="noreferrer">sitemap.xml</a> and <a className="underline" href="/robots.txt" target="_blank" rel="noreferrer">robots.txt</a> for {site}.
        </p>
      </fieldset>

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <label htmlFor="seo-page" className="mb-1.5 block text-sm font-semibold text-ink">Page</label>
            <select id="seo-page" className={input} value={path} onChange={(e) => setPath(e.target.value)}>
              {options.map((o) => <option key={o.path} value={o.path}>{o.label}</option>)}
            </select>
          </div>
          <div role="group" aria-label="View" className="flex gap-1 rounded-md border border-line-strong p-0.5">
            {Object.entries(VIEWS).map(([id, name]) => (
              <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={cn('min-h-10 flex-1 cursor-pointer rounded px-4 text-sm font-semibold', mode === id ? 'bg-ink text-paper' : 'text-body hover:text-ink')}>{name}</button>
            ))}
          </div>
        </div>
        {body}
      </div>
    </div>
  )
}
