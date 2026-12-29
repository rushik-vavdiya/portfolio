import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import { lazyWithPreload } from '../../utils/lazy.jsx'
import { serviceGroups, servicePath } from '../../utils/services.js'
import { icons } from '../common/icons.js'
import { Container } from '../common/Section.jsx'

// The drawings are fetched the first time the menu opens.
const ServiceScene = lazyWithPreload(() => import('../sections/ServiceScene.jsx'))

// The Services entry of the main menu. Pointing at it opens the panel; the arrow opens it for touch and keyboard.
export default function ServicesMenu({ link, active, linkClass }) {
  const { content, sections } = usePortfolio()
  const { services, copy } = content
  const pathname = useLocation().pathname.replace(/(.)\/+$/, '$1') // some hosts add a closing slash
  const t = copy.servicesMenu
  const [open, setOpen] = useState(false)
  const current = services.findIndex((s) => servicePath(s) === pathname)
  const [shown, setShown] = useState(Math.max(0, current))
  const root = useRef(null)
  const button = useRef(null)
  const timer = useRef(0)
  const service = services[shown] ?? services[0]

  const change = useCallback((next, wait = 0) => {
    clearTimeout(timer.current)
    if (next) ServiceScene.preload().catch(() => {})
    timer.current = setTimeout(() => setOpen(next), wait)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    clearTimeout(timer.current)
    setOpen(false)
    if (current >= 0) setShown(current)
  }, [pathname, current])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (root.current.contains(document.activeElement)) button.current.focus()
      change(false)
    }
    const onPress = (e) => !root.current.contains(e.target) && change(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPress)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPress)
    }
  }, [open, change])

  const mouse = (fn) => (e) => e.pointerType === 'mouse' && fn()
  let n = 0

  return (
    <li ref={root} className="flex items-center" onPointerEnter={mouse(() => change(true, 90))} onPointerLeave={mouse(() => change(false, 180))} onBlur={(e) => e.relatedTarget && !root.current.contains(e.relatedTarget) && change(false)}>
      <Link to={link.path} aria-current={active ? 'page' : undefined} onClick={() => change(false)} className={cn(linkClass, 'pr-1')}>
        {link.label}
        <span aria-hidden="true" className="nav-thread stitch absolute bottom-1.5 left-3.5 right-1" />
      </Link>
      <button ref={button} type="button" aria-expanded={open} aria-controls="services-menu" aria-label={t.toggle} onClick={() => change(!open)} className="flex h-11 w-7 cursor-pointer items-center justify-center rounded text-body hover:text-ink">
        <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform duration-300', open && 'rotate-180')} />
      </button>

      <div id="services-menu" data-open={open ? '' : undefined} className="mega absolute inset-x-0 top-full border-t border-line bg-paper shadow-lift">
        <Container className="max-h-[calc(100dvh-var(--header-height))] overflow-y-auto pt-9">
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_21rem]">
            <div className="grid grid-cols-3 gap-x-6">
              {serviceGroups(services).map((group) => (
                <div key={group.name}>
                  {group.name && <p className="mb-3 px-3 text-sm font-semibold text-accent">{group.name}</p>}
                  <ul>
                    {group.items.map((s) => {
                      const Icon = icons[s.icon] ?? icons.code
                      const i = services.indexOf(s)
                      return (
                        <li key={s.slug} className="mega-item" style={{ '--n': n++ }}>
                          <Link to={servicePath(s)} aria-current={i === current ? 'page' : undefined} onPointerEnter={() => setShown(i)} onFocus={() => setShown(i)} onClick={() => change(false)} className={cn('flex gap-3.5 rounded-xl px-3 py-2.5 transition-colors duration-200', i === shown ? 'bg-card' : 'hover:bg-card')}>
                            <Icon className={cn('mt-0.5 size-5 shrink-0', i === shown ? 'text-accent' : 'text-faint')} strokeWidth={1.6} aria-hidden="true" />
                            <span className="min-w-0">
                              <span className="block text-[0.9375rem] font-semibold leading-snug text-ink">{s.name}</span>
                              {s.tagline && <span className="mt-0.5 block text-caption text-faint">{s.tagline}</span>}
                            </span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Follows the service being pointed at. The same link is in the list, so it is skipped by keyboards. */}
            {service && (
              <Link to={servicePath(service)} tabIndex={-1} aria-hidden="true" onClick={() => change(false)} className="group hidden self-start xl:block">
                <span className="block aspect-[16/10] overflow-hidden rounded-xl bg-sunken">
                  {open && <Suspense fallback={null}><ServiceScene key={service.slug} name={service.scene} index={shown} solo /></Suspense>}
                </span>
                <span className="mt-5 block min-h-[4.5rem] text-[0.9375rem]">{service.description}</span>
                <span className="link text-accent">{t.more}<ArrowRight className="nudge size-4" /></span>
              </Link>
            )}
          </div>

          <div className="mt-7 flex items-center justify-between gap-8 border-t border-line py-4">
            <Link to={link.path} onClick={() => change(false)} className="link shrink-0">{t.all}<ArrowRight className="size-4" aria-hidden="true" /></Link>
            {sections.includes('contact') && (
              <p className="text-right text-sm"><span className="font-semibold text-ink">{t.help}</span> <span className="hidden 2xl:inline">{t.helpText}</span> <Link to="/contact" onClick={() => change(false)} className="ml-2 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">{t.helpAction}</Link></p>
            )}
          </div>
        </Container>
      </div>
    </li>
  )
}
