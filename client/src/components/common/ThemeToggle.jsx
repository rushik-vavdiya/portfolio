import { Moon, Sun } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'

export default function ThemeToggle() {
  const { config, content, scheme, toggleScheme } = usePortfolio()
  if (!config.theme.allowToggle) return null
  const Icon = scheme === 'dark' ? Sun : Moon
  const t = content.copy.accessibility
  const label = scheme === 'dark' ? t.lightMode : t.darkMode
  return (
    <button type="button" onClick={toggleScheme} aria-label={label} title={label} className="press group flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink hover:border-ink">
      <Icon className="size-5 transition-transform duration-300 group-hover:rotate-12" strokeWidth={1.7} aria-hidden="true" />
    </button>
  )
}
