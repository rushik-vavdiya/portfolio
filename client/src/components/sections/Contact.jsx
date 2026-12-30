import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Availability from '../common/Availability.jsx'
import BrandIcon, { brandOf } from '../common/BrandIcon.jsx'
import CopyButton from '../common/CopyButton.jsx'
import Section from '../common/Section.jsx'
import EmailText from '../common/EmailText.jsx'
import ContactForm from './ContactForm.jsx'

const row = 'flex min-h-14 min-w-0 items-center gap-3.5 py-2 font-medium text-ink'
const Mark = ({ children }) => <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-card text-accent">{children}</span>

function LocalTime({ zone, label, zoneLabel }) {
  const [time, setTime] = useState('')
  useEffect(() => {
    let clock
    try {
      clock = new Intl.DateTimeFormat('en-IN', { timeZone: zone || undefined, hour: '2-digit', minute: '2-digit' })
    } catch {
      return
    }
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const timer = setInterval(tick, 30000)
    return () => clearInterval(timer)
  }, [zone])
  return (
    <li className={row}>
      <Mark><Clock className="size-4" /></Mark>
      <span>{label}: <span className="tabular-nums">{time}</span> <span className="inline-block font-normal text-faint">({zoneLabel})</span></span>
    </li>
  )
}

// The page banner, then every direct way to reach me beside the form.
export default function Contact() {
  const { config, content, mode } = usePortfolio()
  const { state, key } = useLocation()
  const { email, location } = config.personalInformation
  const copy = config.contact[mode]
  const { labels } = content.copy

  return (
    <Section id="contact" title={copy.title} intro={copy.intro} extra={<Availability className="rounded-full border border-line bg-card px-4 py-2" />}>
      <div className="grid items-stretch gap-grid lg:grid-cols-12">
        <div className="card min-w-0 p-4 shadow-soft sm:p-8 lg:col-span-4 lg:p-5 xl:p-8">
          <ul className="divide-y divide-line">
            <li className="flex items-center justify-between gap-2">
              <a href={`mailto:${email}`} className={`${row} flex-1 hover:text-accent`}><Mark><Mail className="size-4" /></Mark><span className="@container min-w-0 flex-1"><span className="block text-[clamp(0.75rem,8cqi,1rem)]"><EmailText email={email} /></span></span></a>
              <CopyButton value={email} />
            </li>
            {config.socialLinks.filter((l) => l.url).map((l) => (
              <li key={l.id}><a href={l.url} target="_blank" rel="noreferrer" className={`${row} hover:text-accent`}><Mark><BrandIcon name={brandOf(l)} className="size-4" /></Mark>{l.label}<ArrowUpRight className="ml-auto size-4 shrink-0 text-faint" aria-hidden="true" /><span className="sr-only"> ({content.copy.accessibility.newTab})</span></a></li>
            ))}
            {location && <li className={row}><Mark><MapPin className="size-4" /></Mark>{location}</li>}
            {labels.localTime && <LocalTime zone={labels.timeZone} label={labels.localTime} zoneLabel={labels.timeZoneLabel} />}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-8 [&>*]:h-full [&>form]:content-center">
          <ContactForm key={mode} copy={copy} text={content.copy.form} email={email} start={state?.subject ? { ...state, key } : null} />
        </div>
      </div>
    </Section>
  )
}
