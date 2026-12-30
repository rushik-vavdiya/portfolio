import { useEffect, useState } from 'react'
import { Mail, Trash2 } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import { api, setToken } from '../services/api.js'
import { input, iconButton } from './Field.jsx'

export function Messages({ onChange }) {
  const [list, setList] = useState(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const load = () => api('/admin/messages').then((next) => { setList(next); onChange?.(next) }, (e) => setError(e.message))
  useEffect(() => {
    load()
  }, [])

  const toggle = (m) => api(`/admin/messages/${m._id}`, { method: 'PATCH', body: { read: !m.read } }).then(load, (e) => setError(e.message))
  const remove = (m) => window.confirm('Delete this message for good?') && api(`/admin/messages/${m._id}`, { method: 'DELETE' }).then(load, (e) => setError(e.message))

  if (error) return <p role="alert">{error}</p>
  if (!list) return <p>Loading…</p>
  if (!list.length) return <p>No messages yet. Messages sent through the contact form appear here.</p>
  const shown = filter === 'unread' ? list.filter((m) => !m.read) : list
  return (
    <div>
    <div role="group" aria-label="Show" className="mb-4 inline-flex gap-1 rounded-md border border-line-strong p-0.5">
      {[['all', `All (${list.length})`], ['unread', `Unread (${list.filter((m) => !m.read).length})`]].map(([id, label]) => (
        <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`min-h-10 cursor-pointer rounded px-4 text-sm font-semibold ${filter === id ? 'bg-ink text-paper' : 'text-body hover:text-ink'}`}>{label}</button>
      ))}
    </div>
    {!shown.length && <p>No unread messages.</p>}
    <ul className="space-y-3">
      {shown.map((m) => (
        <li key={m._id} className={`rounded-lg border bg-card p-5 ${m.read ? 'border-line' : 'border-accent'}`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-semibold text-ink">{m.subject}</h2>
              <p className="flex flex-wrap gap-x-2 break-words text-sm">
                <span>{m.name}</span>
                <span className="min-w-0">{m.email}</span>
                <span className="whitespace-nowrap">{new Date(m.createdAt).toLocaleString()}</span>
              </p>
            </div>
            <div className="flex gap-2">
              <a className={iconButton} href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`} aria-label="Reply by email"><Mail className="size-4" aria-hidden="true" /></a>
              <button type="button" className={iconButton} onClick={() => remove(m)} aria-label="Delete message"><Trash2 className="size-4" aria-hidden="true" /></button>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-wrap break-words text-sm text-ink">{m.message}</p>
          <button type="button" onClick={() => toggle(m)} className="mt-2 min-h-10 cursor-pointer text-sm font-semibold text-accent">{m.read ? 'Mark as unread' : 'Mark as read'}</button>
        </li>
      ))}
    </ul>
    </div>
  )
}

export function Account({ email }) {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [status, setStatus] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    try {
      const data = await api('/auth/password', { method: 'POST', body: { current, next } })
      setToken(data.accessToken)
      setCurrent('')
      setNext('')
      setStatus('Password changed.')
    } catch (error) {
      setStatus(error.message)
    }
  }
  return (
    <form onSubmit={submit} className="max-w-sm space-y-4">
      <p className="text-sm">Signed in as <span className="block font-semibold text-ink">{email}</span></p>
      <label className="block text-sm font-semibold text-ink">Current password<input type="password" autoComplete="current-password" required className={`${input} mt-1.5`} value={current} onChange={(e) => setCurrent(e.target.value)} /></label>
      <label className="block text-sm font-semibold text-ink">New password<input type="password" autoComplete="new-password" required minLength={10} maxLength={72} aria-describedby="password-hint" className={`${input} mt-1.5`} value={next} onChange={(e) => setNext(e.target.value)} /></label>
      <p id="password-hint" className="-mt-2 text-xs text-faint">10 to 72 characters.</p>
      <Button type="submit">Change password</Button>
      <p role="status" className="text-sm">{status}</p>
    </form>
  )
}
