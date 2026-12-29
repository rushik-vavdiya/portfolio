import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import { serviceGroups, servicePath } from '../../utils/services.js'
import Availability from '../common/Availability.jsx'
import Button from '../common/Button.jsx'
import CtaButton, { ctaVisible } from '../common/CtaButton.jsx'
import SocialLinks from '../common/SocialLinks.jsx'

export default function MobileMenu({ open, onClose, toggle, links, active, showResume }) {
  const { config, content, mode, sections } = usePortfolio()
  const { header } = config.cta[mode]
  const panel = useRef(null)
  const [listed, setListed] = useState(false)
  const { services } = content

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 80rem)')
    const header = panel.current.closest('header')
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        toggle.current?.focus()
      }
      // Keep keyboard focus inside the header and its open menu.
      if (e.key === 'Tab') {
        const items = [...header.querySelectorAll('a[href], button')].filter((el) => el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden')
        const first = items[0]
        const last = items.at(-1)
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    const onWiden = (e) => e.matches && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onWiden)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onWiden)
    }
  }, [open, onClose, toggle])

  // `inert` keeps the closed menu out of the tab order while it animates.
  return (
    <div ref={panel} id="mobile-menu" inert={!open} className={cn('absolute inset-x-0 top-full h-[calc(100dvh-var(--header-height))] overflow-y-auto bg-paper transition-[opacity,visibility] duration-300 xl:hidden', open ? 'menu-open visible opacity-100' : 'invisible opacity-0')}>
      <nav aria-label={content.copy.accessibility.mobileNav} className="container-site flex min-h-full flex-col pb-12 pt-6">
        <ul>
          {links.map((link, i) => (
            <li key={link.id} className="menu-item border-b border-line" style={{ '--n': i }}>
              <div className="flex items-center">
                <Link to={link.path} onClick={onClose} aria-current={active === link.id ? 'page' : undefined} className={cn('heading flex min-h-16 flex-1 items-center text-3xl tracking-tight', active === link.id && 'text-accent')}>
                  {link.label}
                </Link>
                {link.id === 'services' && services.length > 0 && (
                  <button type="button" aria-expanded={listed} aria-controls="mobile-services" aria-label={content.copy.servicesMenu.toggle} onClick={() => setListed(!listed)} className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink">
                    <ChevronDown aria-hidden="true" className={cn('size-5 transition-transform duration-300', listed && 'rotate-180')} />
                  </button>
                )}
              </div>
              {link.id === 'services' && services.length > 0 && (
                <div id="mobile-services" data-open={listed ? '' : undefined} className="faq-panel">
                  <div>
                    {serviceGroups(services).map((group) => (
                      <div key={group.name} className="pb-5">
                        {group.name && <p className="text-sm font-semibold text-accent">{group.name}</p>}
                        <ul className="mt-1">
                          {group.items.map((s) => <li key={s.slug}><Link to={servicePath(s)} onClick={onClose} className="flex min-h-11 items-center text-[1.0625rem] text-body hover:text-ink">{s.name}</Link></li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="menu-item mt-10 grid gap-3" style={{ '--n': links.length }} onClick={onClose}>
          {ctaVisible(header, sections) && <CtaButton cta={header} variant="accent" size="lg" />}
          {showResume && <Button href={config.resume.url} download={config.resume.fileName} variant="secondary" size="lg" icon={Download}>{content.copy.navigation.resume}</Button>}
        </div>
        <div className="menu-item mt-auto flex flex-wrap items-center justify-between gap-4 pt-10" style={{ '--n': links.length + 1 }}>
          <Availability />
          <SocialLinks />
        </div>
      </nav>
    </div>
  )
}
