import { ArrowRight, Download } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { pagePath } from '../../config/pages.js'
import Button from './Button.jsx'

// A button that points at a switched-off page is hidden.
export const ctaVisible = (cta, sections) => Boolean(cta?.label) && (cta.action === 'resume' || /^(https?:|mailto:|\/)/.test(cta.to ?? '') || sections.includes(cta.to))

// Turns a CTA entry from the config into a resume download, an outside link or a page link.
export default function CtaButton({ cta, ...props }) {
  const { config } = usePortfolio()
  if (!cta?.label) return null
  if (cta.action === 'resume') {
    return <Button href={config.resume.url} download={config.resume.fileName} icon={Download} {...props}>{cta.label}</Button>
  }
  if (/^(https?:|mailto:)/.test(cta.to ?? '')) {
    return <Button href={cta.to} icon={ArrowRight} {...props}>{cta.label}</Button>
  }
  const to = cta.to?.startsWith('/') ? cta.to : pagePath(cta.to)
  return <Button to={to} icon={ArrowRight} {...props}>{cta.label}</Button>
}
