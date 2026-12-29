import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import BrandIcon, { brandOf } from './BrandIcon.jsx'

export default function SocialLinks({ className }) {
  const { config, content } = usePortfolio()
  const links = config.socialLinks.filter((l) => l.url)
  if (!links.length) return null
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {links.map((l) => (
        <li key={l.id}>
          <a href={l.url} target="_blank" rel="noreferrer" aria-label={`${l.label} (${content.copy.accessibility.newTab})`} className="press flex size-11 items-center justify-center rounded-full border border-line-strong text-ink hover:border-ink">
            <BrandIcon name={brandOf(l)} />
          </a>
        </li>
      ))}
    </ul>
  )
}
