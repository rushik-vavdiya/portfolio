import { ArrowUp, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { availablePages } from '../../config/pages.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { serviceGroups, servicePath } from '../../utils/services.js'
import Availability from '../common/Availability.jsx'
import BrandIcon, { brandOf } from '../common/BrandIcon.jsx'
import CopyButton from '../common/CopyButton.jsx'
import CtaButton from '../common/CtaButton.jsx'
import Deep from '../common/Deep.jsx'
import EmailText from '../common/EmailText.jsx'
import { LogoMark, Wordmark } from '../common/Logo.jsx'
import Reveal from '../common/Reveal.jsx'
import { Container } from '../common/Section.jsx'

const item = 'inline-flex min-h-9 items-center gap-2 py-1.5 text-[0.9375rem] leading-snug text-body hover:text-ink aria-[current=page]:text-accent'

function Column({ title, children }) {
  return (
    <nav aria-label={title} className="min-w-0">
      <h2 className="font-semibold text-ink">{title}</h2>
      <ul className="mt-4 space-y-0.5">{children}</ul>
    </nav>
  )
}

function EmailCard({ email, label, className = '' }) {
  return (
    <div className={`flex items-center gap-3 rounded-2xl border border-line-strong bg-paper py-3 pl-4 pr-2 sm:pl-3 sm:pr-3 ${className}`}>
      <a href={`mailto:${email}`} className="group flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
        <span className="hidden size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-on-accent sm:flex"><Mail className="size-5" aria-hidden="true" /></span>
        <span className="@container min-w-0 flex-1">
          <span className="block text-sm">{label}</span>
          <span className="block text-[clamp(0.75rem,8cqi,1.125rem)] font-semibold text-ink group-hover:text-accent"><EmailText email={email} /></span>
        </span>
      </a>
      <CopyButton value={email} />
    </div>
  )
}

export default function Footer() {
  const { config, content, brand, mode, sections } = usePortfolio()
  const { email, location } = config.personalInformation
  const { name } = brand
  const t = content.copy.footer
  const links = availablePages(sections, mode, content.copy.navigation)
  const { pathname } = useLocation()
  const current = (path) => (path === pathname.replace(/(.)\/$/, '$1') ? 'page' : undefined)
  // The contact page already asks, so the footer doesn't ask again there.
  const showCta = sections.includes('contact') && !current('/contact')
  const cta = config.cta[mode].tertiary?.label ? config.cta[mode].tertiary : config.cta[mode].header
  // Two services from each group, then a link to the full list.
  const services = sections.includes('services') ? serviceGroups(content.services).flatMap((group) => group.items.slice(0, 2)) : []

  return (
    // A line sets the footer apart; the background is the same as the page.
    <Deep as="footer" className="defer-render overflow-hidden border-t border-line">
      <Container className="pt-14 sm:pt-20">
        {showCta && (
          <Reveal as="section" aria-labelledby="footer-cta" className="footer-panel mb-14 grid items-center gap-10 rounded-3xl border border-line-strong p-6 sm:mb-20 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            <div className="lg:col-span-7">
              <Availability />
              <h2 id="footer-cta" className="heading mt-5 text-h2">{t.ctaTitle[mode]}</h2>
              <p className="mt-4 max-w-lg text-lead">{t.ctaText[mode]}</p>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <EmailCard email={email} label={t.email} />
              <CtaButton cta={cta} variant="accent" size="lg" className="mt-4 w-full" />
            </div>
          </Reveal>
        )}

        <div className="flex flex-col gap-12 pb-14 xl:flex-row xl:justify-between xl:gap-20">
          <div className="xl:max-w-sm">
            <Link to="/" className="group inline-flex items-center gap-3">
              <LogoMark brand={brand} className="size-12" />
              <span className="font-display text-2xl text-ink"><Wordmark name={name} accent={mode === 'freelance'} /></span>
            </Link>
            <p className="mt-5 max-w-sm">{t.note[mode]}</p>
            {!showCta && <EmailCard email={email} label={t.email} className="mt-6 max-w-md" />}
            {location && <p className="mt-5 flex items-center gap-2 text-sm"><MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />{location}</p>}
          </div>
          {/* The services column is not always there, so the columns share the width instead of sitting in fixed tracks. */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:flex md:justify-between xl:max-w-4xl xl:flex-1">
            <Column title={t.pages}>
              {links.map((page) => <li key={page.id}><Link to={page.path} aria-current={current(page.path)} className={item}>{page.label}</Link></li>)}
            </Column>
            {services.length > 0 && (
              <Column title={content.copy.accessibility.servicesNav}>
                {services.map((s) => <li key={s.slug}><Link to={servicePath(s)} aria-current={current(servicePath(s))} className={item}>{s.name}</Link></li>)}
                <li><Link to="/services" className={`${item} font-semibold text-accent`}>{content.copy.servicesMenu.all}</Link></li>
              </Column>
            )}
            <Column title={t.work}>
              {content.projects.map((p) => <li key={p.slug}><Link to={`/projects/${p.slug}`} aria-current={current(`/projects/${p.slug}`)} className={item}>{p.name}</Link></li>)}
            </Column>
            <Column title={t.connect}>
              {config.socialLinks.filter((l) => l.url).map((l) => (
                <li key={l.id}><a href={l.url} target="_blank" rel="noreferrer" className={item}><BrandIcon name={brandOf(l)} className="size-4 shrink-0" />{l.label}<ArrowUpRight className="size-3.5" aria-hidden="true" /></a></li>
              ))}
              {config.resume.url && <li><a href={config.resume.url} download={config.resume.fileName} className={item}><Download className="size-4 shrink-0" aria-hidden="true" />{t.resume}</a></li>}
            </Column>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-strong py-6 text-sm">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {name}. {t.rights}</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="link cursor-pointer">{t.top}<ArrowUp className="size-4" aria-hidden="true" /></button>
        </div>
      </Container>
    </Deep>
  )
}
