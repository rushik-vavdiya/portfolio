import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Button from '../common/Button.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

function Choices({ legend, type, name, options, isOn, onPick }) {
  return (
    <fieldset>
      <legend className="heading text-h3">{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label key={option} className="press inline-flex min-h-12 cursor-pointer items-center rounded-full border border-line-strong bg-card px-5 text-[0.9375rem] font-medium text-ink hover:border-ink has-checked:border-accent has-checked:bg-accent has-checked:text-on-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent">
            <input type={type} name={name} checked={isOn(option)} onChange={() => onPick(option)} className="sr-only" />{option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

// Choices on the left become a message on the right, which the contact form then opens with.
export default function Planner() {
  const { config, content, sections } = usePortfolio()
  const { types, needs, stages } = content.planner
  const t = content.copy.planner
  const [type, setType] = useState('')
  const [picked, setPicked] = useState([])
  const [stage, setStage] = useState('')

  const lines = [[t.type, type], [t.needs, needs.filter((n) => picked.includes(n)).join(', ')], [t.stage, stage]].filter(([, answer]) => answer)
  const message = [t.greeting, ...lines.map(([question, answer]) => `${question}\n${answer}`)].join('\n\n')
  const link = sections.includes('contact')
    ? { to: '/contact', state: { subject: type ? `${t.subject}: ${type}` : t.subject, message } }
    : { href: `mailto:${config.personalInformation.email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(message)}` }

  return (
    <Section id="planner">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-10 lg:col-span-7">
          <Choices legend={t.type} type="radio" name="plan-type" options={types} isOn={(o) => o === type} onPick={setType} />
          <Choices legend={t.needs} type="checkbox" name="plan-needs" options={needs} isOn={(o) => picked.includes(o)} onPick={(o) => setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]))} />
          <Choices legend={t.stage} type="radio" name="plan-stage" options={stages} isOn={(o) => o === stage} onPick={setStage} />
        </div>
        <div className="lg:col-span-5">
          <div className="notepaper rounded-lg p-7 shadow-lift sm:p-9 lg:sticky lg:top-28">
            <Subheading className="heading text-h3">{t.brief}</Subheading>
            <div aria-live="polite" className="mt-5 min-h-44">
              {lines.length ? (
                <dl className="space-y-5">
                  {lines.map(([question, answer]) => <div key={question} className="fade-in"><dt className="text-sm text-faint">{question}</dt><dd className="mt-0.5 font-medium text-ink">{answer}</dd></div>)}
                </dl>
              ) : <p>{t.empty}</p>}
            </div>
            <Button {...link} size="lg" icon={ArrowRight} className="mt-6 w-full">{t.send}</Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
