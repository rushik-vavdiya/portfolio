import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { availablePages } from '../../config/pages.js'
import { cn } from '../../utils/cn.js'
import CtaButton, { ctaVisible } from '../common/CtaButton.jsx'
import Deep from '../common/Deep.jsx'
import { Container } from '../common/Section.jsx'
import ThemeToggle from '../common/ThemeToggle.jsx'
import ScrollProgress from '../common/ScrollProgress.jsx'
import { LogoMark, Wordmark } from '../common/Logo.jsx'
import MobileMenu from './MobileMenu.jsx'
import ServicesMenu from './ServicesMenu.jsx'

export default function Header() {
  const { config, content, brand, mode, sections } = usePortfolio()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const nav = content.copy.navigation
  const a11y = content.copy.accessibility
  const links = availablePages(sections, mode, nav)
  const active = links.find((l) => l.path !== '/' && pathname.startsWith(l.path))?.id ?? (pathname === '/' ? 'home' : '')
  const showResume = mode === 'job' && Boolean(config.resume.url)
  const header = config.cta[mode].header
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <Deep as="header" className="sticky top-0 z-40 shadow-[0_1px_0_var(--deep)]">
      <Container className="flex h-(--header-height) items-center justify-between gap-2 min-[360px]:gap-4">
        <Link to="/" onClick={close} className="group flex min-h-11 min-w-0 items-center gap-2 text-ink min-[360px]:gap-3">
          <LogoMark brand={brand} className="size-9 min-[360px]:size-10" />
          <span className="truncate font-display text-lg font-medium min-[360px]:text-xl tracking-tight"><Wordmark name={brand.name} accent={mode === 'freelance'} /></span>
        </Link>

        <nav aria-label={a11y.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => {
              const linkClass = cn('relative flex min-h-11 items-center px-3.5 text-[0.9375rem] font-medium', active === link.id ? 'text-ink' : 'text-body hover:text-ink')
              if (link.id === 'services' && content.services.length) return <ServicesMenu key={link.id} link={link} active={active === link.id} linkClass={linkClass} />
              return (
                <li key={link.id}>
                  <Link to={link.path} aria-current={active === link.id ? 'page' : undefined} className={linkClass}>
                    {link.label}
                    <span aria-hidden="true" className="nav-thread stitch absolute inset-x-3.5 bottom-1.5" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {showResume && (
            <a href={config.resume.url} download={config.resume.fileName} className="link hidden px-3 md:inline-flex">
              <Download className="size-4" aria-hidden="true" />{nav.resume}
            </a>
          )}
          {ctaVisible(header, sections) && (
            <div className="hidden sm:block">
              <CtaButton cta={header} icon={undefined} className="whitespace-nowrap" />
            </div>
          )}
          <ThemeToggle />
          <button ref={toggle} type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? a11y.closeMenu : a11y.openMenu} className="press flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink hover:border-ink xl:hidden">
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>
      <ScrollProgress />
      <MobileMenu open={open} onClose={close} toggle={toggle} links={links} active={active} showResume={showResume} />
    </Deep>
  )
}
