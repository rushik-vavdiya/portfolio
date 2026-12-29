import { useMemo, useState } from 'react'
import { Eye } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import { availablePages } from '../config/pages.js'
import { buildPortfolio } from '../services/portfolioService.js'
import { labelOf, tabKeys, tabs } from './names.js'
import Preview from './Preview.jsx'

const tabFor = (key) => tabs.find((t) => tabKeys(t).includes(key))
const when = (date) => new Date(date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

function Changes({ title, times, empty, open }) {
  const rows = Object.entries(times).filter(([key]) => tabFor(key)).sort((a, b) => new Date(b[1]) - new Date(a[1])).slice(0, 6)
  return (
    <section className="card p-5">
      <h2 className="font-semibold text-ink">{title}</h2>
      {rows.length ? (
        <ul className="mt-2 divide-y divide-line">
          {rows.map(([key, date]) => (
            <li key={key}>
              <button type="button" onClick={() => open(tabFor(key).id)} className="flex min-h-11 w-full cursor-pointer flex-wrap items-center justify-between gap-x-3 py-2 text-left text-sm hover:text-accent">
                <span className="font-semibold text-ink">{key === 'config' ? 'Site settings' : labelOf(key)}</span>
                <span className="text-xs text-faint">{when(date)}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : <p className="mt-2 text-sm">{empty}</p>}
    </section>
  )
}

export default function Dashboard({ store, messages, open }) {
  const [previewing, setPreviewing] = useState(false)
  const { config, content } = useMemo(() => buildPortfolio(store.published), [store.published])
  const drafts = Object.keys(store.drafts).length
  const unread = messages?.filter((m) => !m.read).length
  const mode = config.activeMode
  const live = availablePages(config.enabledSections[mode].filter((s) => s.enabled).map((s) => s.id), mode, content.copy.navigation)

  const stats = [
    ['Unread messages', unread ?? '–', 'messages'],
    ['Projects', content.projects.length, 'projects'],
    ['Services', content.services.length, 'services'],
    ['Unpublished drafts', drafts, drafts ? tabFor(Object.keys(store.drafts)[0])?.id : null],
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([label, value, tab]) => (
          <button key={label} type="button" disabled={!tab} onClick={() => open(tab)} className="card p-4 text-left enabled:cursor-pointer enabled:hover:border-ink">
            <span className="block font-display text-3xl text-ink">{value}</span>
            <span className="mt-1 block text-sm">{label}</span>
          </button>
        ))}
      </div>

      <section className="card p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-semibold text-ink">Live site</h2>
            <p className="mt-1 text-sm">
              Visitors first see the {mode === 'job' ? 'Full-time' : 'Freelance'} view. Switching views is {config.allowVisitorModeSwitch ? 'on' : 'off'}. Search indexing is {content.seo.allowIndexing ? 'on' : 'off'}.
            </p>
            <p className="mt-1 text-sm">Pages: {live.map((p) => p.label).join(', ')}.</p>
          </div>
          <Button variant="secondary" icon={Eye} onClick={() => setPreviewing(true)}>{drafts ? 'Preview drafts' : 'Preview site'}</Button>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Changes title="Waiting to be published" times={store.drafted} empty="No drafts. Everything you saved is live." open={open} />
        <Changes title="Recently published" times={store.updated} empty="The site is using the built-in content." open={open} />
      </div>

      <section className="card p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold text-ink">Latest messages</h2>
          <button type="button" onClick={() => open('messages')} className="min-h-10 cursor-pointer text-sm font-semibold text-accent underline">See all</button>
        </div>
        {messages?.length ? (
          <ul className="divide-y divide-line">
            {messages.slice(0, 4).map((m) => (
              <li key={m._id} className="py-2 text-sm">
                <p className="truncate font-semibold text-ink">{!m.read && <><span className="mr-2 inline-block size-2 rounded-full bg-accent" aria-hidden="true" /><span className="sr-only">Unread: </span></>}{m.subject}</p>
                <p className="truncate text-xs text-faint">{m.name} · {when(m.createdAt)}</p>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm">{messages ? 'No messages yet.' : 'Messages are unavailable right now.'}</p>}
      </section>

      <section className="card p-5">
        <h2 className="font-semibold text-ink">Quick edits</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {['profile', 'projects', 'experience', 'sections', 'seo'].map((id) => (
            <Button key={id} variant="secondary" onClick={() => open(id)}>{tabs.find((t) => t.id === id).title}</Button>
          ))}
        </div>
      </section>

      {previewing && <Preview content={{ ...store.published, ...store.drafts }} onClose={() => setPreviewing(false)} />}
    </div>
  )
}
