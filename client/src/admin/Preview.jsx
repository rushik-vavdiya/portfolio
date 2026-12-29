import { useEffect, useRef, useState } from 'react'
import { Monitor, Smartphone, X } from 'lucide-react'
import { availablePages } from '../config/pages.js'
import { buildPortfolio } from '../services/portfolioService.js'
import { cn } from '../utils/cn.js'
import { servicePath } from '../utils/services.js'
import { clearPreview, storePreview } from '../utils/preview.js'
import { iconButton, input } from './Field.jsx'

// Shows the site with the content currently in the editor, before it is saved.
export default function Preview({ content, path: initialPath = '/', mode: initialMode, onClose }) {
  const dialog = useRef(null)
  const [portfolio] = useState(() => {
    storePreview(content)
    return buildPortfolio(content)
  })
  const [mode, setMode] = useState(initialMode ?? portfolio.config.activeMode)
  const [path, setPath] = useState(initialPath)
  const [device, setDevice] = useState(() => (window.innerWidth < 768 ? 'mobile' : 'desktop'))

  useEffect(() => {
    storePreview(content)
    if (!dialog.current.open) dialog.current.showModal()
  }, [content])

  const sections = portfolio.config.enabledSections[mode].filter((s) => s.enabled).map((s) => s.id)
  const options = [
    ...availablePages(sections, mode, portfolio.content.copy.navigation).map((p) => [p.path, p.label]),
    ...portfolio.content.projects.map((p) => [`/projects/${p.slug}`, p.name]),
    ...(sections.includes('services') ? portfolio.content.services.map((s) => [servicePath(s), s.name]) : []),
  ]
  const shown = options.some(([p]) => p === path) ? path : '/'

  return (
    <dialog ref={dialog} onClose={() => { clearPreview(); onClose() }} aria-label="Preview" className="m-0 h-dvh max-h-none w-screen max-w-none bg-sunken p-0 text-body">
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-2 border-b border-line bg-card p-3">
          <p className="mr-auto text-sm font-semibold text-ink">Preview <span className="font-normal text-faint">· not visible to visitors</span></p>
          <div className="w-40 sm:w-56">
            <select aria-label="Page" className={input} value={shown} onChange={(e) => setPath(e.target.value)}>
              {options.map(([p, label]) => <option key={p} value={p}>{label}</option>)}
            </select>
          </div>
          <div className="w-32">
            <select aria-label="View" className={input} value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="job">Full-time</option>
              <option value="freelance">Freelance</option>
            </select>
          </div>
          <div className="hidden gap-2 sm:flex">
            {[['desktop', Monitor], ['mobile', Smartphone]].map(([id, Icon]) => (
              <button key={id} type="button" aria-pressed={device === id} aria-label={`${id} preview`} onClick={() => setDevice(id)} className={cn(iconButton, 'aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper')}><Icon className="size-4" aria-hidden="true" /></button>
            ))}
          </div>
          <button type="button" onClick={() => dialog.current.close()} aria-label="Close preview" className={iconButton}><X className="size-4" aria-hidden="true" /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto p-0 sm:p-4">
          <iframe key={`${shown}-${mode}`} title="Site preview" src={`${shown}?preview=1&mode=${mode}`} className={cn('mx-auto block h-full w-full border-0 bg-paper sm:rounded-lg sm:border sm:border-line', device === 'mobile' && 'max-w-[390px]')} />
        </div>
      </div>
    </dialog>
  )
}
