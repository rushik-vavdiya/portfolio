import { BriefcaseBusiness, Handshake } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { pages } from '../../config/pages.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import Deep from '../common/Deep.jsx'
import { Container } from '../common/Section.jsx'

export default function ModeSwitch() {
  const { config, content, mode, setMode } = usePortfolio()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  if (!config.allowVisitorModeSwitch) return null
  const t = content.copy.navigation
  const options = [
    { id: 'job', label: t.modeJob, short: t.modeJobShort, icon: BriefcaseBusiness },
    { id: 'freelance', label: t.modeFreelance, short: t.modeFreelanceShort, icon: Handshake },
  ]

  const choose = (next) => {
    setMode(next)
    // Leave a page that the other view doesn't have.
    const page = pages.find((p) => p.path === pathname)
    if (pathname.startsWith('/services/') && !config.enabledSections[next].some((s) => s.id === 'services' && s.enabled)) navigate('/')
    else if (page && page.id !== 'home' && !config.enabledSections[next].some((s) => s.id === page.main && s.enabled)) navigate('/')
  }

  return (
    <Deep className="border-b border-line">
      <Container className="flex items-center justify-center gap-4 py-1.5 sm:justify-between">
        <p className="hidden text-caption text-faint sm:block">{mode === 'job' ? t.modeJobNote : t.modeFreelanceNote}</p>
        <div role="group" aria-label={content.copy.accessibility.modeSwitch} className="relative grid w-full max-w-sm grid-cols-2 rounded-full border border-line-strong bg-card p-0.5">
          <span aria-hidden="true" className={cn('absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-ink transition-transform duration-300 ease-out-soft', mode === 'freelance' && 'translate-x-full')} />
          {options.map(({ id, label, short, icon: Icon }) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => choose(id)} className={cn('relative flex min-h-9 min-w-0 cursor-pointer items-center justify-center gap-2 rounded-full px-2 text-caption font-semibold', mode === id ? 'text-paper' : 'text-body hover:text-ink')}>
              <Icon className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate sm:hidden">{short}</span>
              <span className="hidden truncate sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </Container>
    </Deep>
  )
}
