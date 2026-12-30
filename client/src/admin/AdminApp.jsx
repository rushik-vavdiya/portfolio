import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronRight, ExternalLink, LogOut, Menu, X } from 'lucide-react'
import '../services/serviceDetails.js'
import Button from '../components/common/Button.jsx'
import ThemeToggle from '../components/common/ThemeToggle.jsx'
import { api, refresh, setToken } from '../services/api.js'
import { cn } from '../utils/cn.js'
import Dashboard from './Dashboard.jsx'
import Editor from './Editor.jsx'
import { iconButton, input } from './Field.jsx'
import { groups, tabKeys, tabs } from './names.js'
import { Account, Messages } from './Panels.jsx'
import Search from './Search.jsx'

function Login({ onLogin, offline }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const data = await api('/auth/login', { method: 'POST', body: { email, password } })
      setToken(data.accessToken)
      onLogin(data.email)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }
  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-card p-8 shadow-lift">
        <h1 className="font-display text-3xl font-medium">Portfolio admin</h1>
        {offline && <p role="alert" className="text-sm">The server is not running. Start it in the <code className="font-mono">server</code> folder with <code className="font-mono">npm run dev</code>.</p>}
        <label className="block text-sm font-semibold text-ink">Email<input type="email" autoComplete="username" required maxLength={200} className={`${input} mt-1.5`} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="block text-sm font-semibold text-ink">Password<input type="password" autoComplete="current-password" required maxLength={200} className={`${input} mt-1.5`} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <Button type="submit" className="w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
      </form>
    </main>
  )
}

const fromHash = () => tabs.find((t) => `#${t.id}` === window.location.hash)?.id ?? 'dashboard'
const LEAVE = 'You have unsaved changes. Leave without saving them?'

export default function AdminApp() {
  // undefined while checking, null when signed out.
  const [user, setUser] = useState(undefined)
  const [offline, setOffline] = useState(false)
  const [store, setStore] = useState(null)
  const [messages, setMessages] = useState(null)
  const [error, setError] = useState('')
  const [view, setView] = useState(() => ({ id: fromHash(), focus: null, n: 0 }))
  const [menu, setMenu] = useState(false)
  const dirty = useRef(false)
  const current = useRef(view.id)
  const onDirty = useCallback((value) => { dirty.current = value }, [])

  useEffect(() => {
    refresh().then((d) => setUser(d.email), (e) => {
      setOffline(e.status !== 401)
      setUser(null)
    })
  }, [])

  useEffect(() => {
    if (!user) return
    api('/admin/content').then(setStore, (e) => setError(e.message))
    api('/admin/messages').then(setMessages, () => {})
  }, [user])

  const show = useCallback((id, focus = null) => {
    current.current = id
    dirty.current = false
    setView((v) => ({ id, focus, n: v.n + 1 }))
    setMenu(false)
    window.scrollTo(0, 0)
  }, [])

  // The open tab lives in the address, so reloading and the back button keep it.
  useEffect(() => {
    const back = () => {
      const id = fromHash()
      if (id === current.current) return
      if (dirty.current && !window.confirm(LEAVE)) return window.history.replaceState(null, '', `#${current.current}`)
      show(id)
    }
    window.addEventListener('hashchange', back)
    return () => window.removeEventListener('hashchange', back)
  }, [show])

  useEffect(() => {
    if (!menu) return
    const close = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menu])

  if (user === undefined) return <p className="p-10">Loading…</p>
  if (!user) return <Login onLogin={setUser} offline={offline} />

  const tab = tabs.find((t) => t.id === view.id)
  const open = (id, focus = null) => {
    if (id === view.id && !focus) return setMenu(false)
    if (dirty.current && !window.confirm(LEAVE)) return
    if (id !== view.id) window.history.pushState(null, '', `#${id}`)
    show(id, focus)
  }
  const logout = async () => {
    if (dirty.current && !window.confirm(LEAVE)) return
    await api('/auth/logout', { method: 'POST' }).catch(() => {})
    setToken(null)
    setStore(null)
    setMessages(null)
    setUser(null)
  }
  const unread = messages?.filter((m) => !m.read).length ?? 0
  const hasDraft = (t) => store && tabKeys(t).some((k) => k in store.drafts)

  let body
  if (tab.custom === 'messages') body = <Messages onChange={setMessages} />
  else if (tab.custom === 'account') body = <Account email={user} />
  else if (error) body = <p role="alert">{error}</p>
  else if (!store) body = <p>Loading content…</p>
  else if (tab.custom === 'dashboard') body = <Dashboard store={store} messages={messages} open={open} />
  else body = <Editor key={view.n} tab={tab} store={store} onStore={setStore} onDirty={onDirty} focus={view.focus} />

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_1fr]">
      {menu && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setMenu(false)} aria-hidden="true" />}
      <aside id="admin-menu" className={cn('fixed inset-y-0 left-0 z-40 w-72 max-w-[85vw] flex-col overflow-y-auto border-r border-line bg-sunken p-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-auto lg:max-w-none', menu ? 'flex' : 'hidden')}>
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-2xl font-medium text-ink">Admin</p>
          <span className="lg:hidden"><button type="button" onClick={() => setMenu(false)} aria-label="Close menu" className={iconButton}><X className="size-4" aria-hidden="true" /></button></span>
        </div>
        <nav aria-label="Admin" className="mt-4 flex-1 space-y-5">
          {groups.map((g) => (
            <div key={g.title}>
              <p id={`group-${g.title}`} className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-faint">{g.title}</p>
              <ul aria-labelledby={`group-${g.title}`} className="space-y-0.5">
                {g.tabs.map((t) => {
                  const on = t.id === view.id
                  return (
                    <li key={t.id}>
                      <button type="button" aria-current={on ? 'page' : undefined} onClick={() => open(t.id)} className={cn('flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-md px-3 text-left text-sm font-medium', on ? 'bg-ink text-paper' : 'text-body hover:bg-card hover:text-ink')}>
                        <t.icon className="size-4 shrink-0" aria-hidden="true" />
                        <span className="min-w-0 flex-1 truncate">{t.title}</span>
                        {t.id === 'messages' && unread > 0 && <span className="rounded-full bg-accent px-2 text-xs font-semibold text-on-accent">{unread}<span className="sr-only"> unread</span></span>}
                        {hasDraft(t) && <span className="text-xs font-semibold">Draft</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-2">
          <Button href="/" target="_blank" rel="noreferrer" variant="secondary" icon={ExternalLink}>View site</Button>
          <Button variant="secondary" onClick={logout} icon={LogOut}>Sign out</Button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-paper px-4 py-3 sm:px-8">
          <span className="lg:hidden"><button type="button" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} aria-controls="admin-menu" className={iconButton}><Menu className="size-4" aria-hidden="true" /></button></span>
          <div className="flex min-w-0 max-w-xl flex-1"><Search store={store} open={open} /></div>
          <div className="ml-auto"><ThemeToggle /></div>
        </header>
        <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-faint">
              <li><button type="button" onClick={() => open('dashboard')} className="min-h-8 cursor-pointer hover:text-ink hover:underline">Admin</button></li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li>{tab.group}</li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="font-semibold text-ink">{tab.title}</li>
            </ol>
          </nav>
          <h1 className="mt-2 font-display text-3xl font-medium sm:text-4xl">{tab.title}</h1>
          {tab.note && <p className="mt-2 text-sm">{tab.note}</p>}
          <div className={cn('mt-8', ['dashboard', 'messages', 'account'].includes(tab.custom) && 'pb-10')}>{body}</div>
        </main>
      </div>
    </div>
  )
}
