import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'

export default function Availability({ className }) {
  const { config, content, mode } = usePortfolio()
  const { available, label } = config.availability[mode]
  return (
    <p className={cn('inline-flex items-center gap-2 text-sm font-medium text-ink', className)}>
      <span aria-hidden="true" className={cn('size-2 shrink-0 rounded-full', available ? 'bg-success' : 'bg-faint')} />
      {available ? label : content.copy.hero.unavailable}
    </p>
  )
}
