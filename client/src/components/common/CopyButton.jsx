import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'

// Copies `value` (the email address) and confirms it with a tick.
export default function CopyButton({ value, className }) {
  const { labels } = usePortfolio().content.copy
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(value).then(() => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, () => {})
  const text = copied ? labels.copied : labels.copyEmail
  return (
    <button type="button" onClick={copy} title={text} className={cn('flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-sunken', className)}>
      {copied ? <Check className="size-4 text-accent" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span className="sr-only" role="status">{text}</span>
    </button>
  )
}
