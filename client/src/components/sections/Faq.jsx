import { useState } from 'react'
import { Plus } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Faq() {
  const { content, mode } = usePortfolio()
  const [open, setOpen] = useState(0)
  if (!content.faq[mode].length) return null

  return (
    <Section id="faq" split>
      <div className="border-t border-line-strong">
        {content.faq[mode].map((item, i) => (
          <div key={i} className="border-b border-line-strong">
            <Subheading>
              <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-tight text-ink hover:text-accent">
                {item.q}
                <Plus className={cn('mr-1 size-5 shrink-0 text-accent transition-transform duration-300', open === i && 'rotate-45')} aria-hidden="true" />
              </button>
            </Subheading>
            <div id={`faq-${i}`} data-open={open === i ? '' : undefined} className="faq-panel">
              <div><p className="max-w-2xl pb-7">{item.a}</p></div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
