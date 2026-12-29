import { ArrowUp, Mail } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Section from '../common/Section.jsx'

// Ready-made messages. Choosing one fills in the form at the top of the page.
export default function Starters() {
  const { content, mode } = usePortfolio()
  const { labels } = content.copy
  const navigate = useNavigate()
  return (
    <Section id="starters">
      <ul className="grid gap-grid md:grid-cols-3">
        {content.starters[mode].map((item, i) => (
          <li key={i} className="flex">
            <button type="button" onClick={() => navigate('/contact', { replace: true, state: { subject: item.subject, message: item.message } })} className="card card-pad card-lift group flex w-full cursor-pointer flex-col items-start text-left shadow-soft hover:border-accent">
              <span aria-hidden="true" className="icon-tile"><Mail className="size-5" /></span>
              <span className="heading mt-6 text-h3">{item.title}</span>
              <span className="mt-2">{item.subject}</span>
              <span className="link mt-4 text-accent">{labels.useMessage}<ArrowUp className="size-4" aria-hidden="true" /></span>
            </button>
          </li>
        ))}
      </ul>
    </Section>
  )
}
