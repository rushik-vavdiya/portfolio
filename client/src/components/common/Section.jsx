import { useContext } from 'react'
import { PageContext } from '../../context/page-context.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import Deep from './Deep.jsx'
import Reveal from './Reveal.jsx'
import RiseText from './RiseText.jsx'

export const Container = ({ className, children, ...props }) => (
  <div className={cn('container-site', className)} {...props}>{children}</div>
)

// "ready-made" stays on one line instead of breaking at its hyphen.
const whole = (text) => text?.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))

// The band that opens every inner page. `extra` sits beneath the introduction.
function Opening({ id, label, heading, lead, action, extra }) {
  return (
    <Deep className="opening relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,#000,transparent_75%)]" />
      <Container className="relative flex flex-col items-center py-16 text-center max-sm:items-start max-sm:py-10 max-sm:text-left sm:py-20 lg:py-24">
        {label && <p className="enter rounded-full border border-line bg-card px-4 py-1 text-sm font-semibold text-accent">{label}</p>}
        <h1 id={`${id}-title`} className="heading mt-5 max-w-4xl text-[clamp(2.25rem,1.6rem+2.8vw,4rem)] leading-[1.08] tracking-tight"><RiseText text={heading} /></h1>
        {lead && <p className="enter mt-5 max-w-2xl text-lead max-sm:mt-4 max-sm:text-base" style={{ '--n': 3 }}>{lead}</p>}
        {(action || extra) && <div className="enter mt-8 flex flex-col items-center gap-4 max-sm:mt-6 max-sm:w-full max-sm:items-start" style={{ '--n': 4 }}>{action}{extra}</div>}
      </Container>
    </Deep>
  )
}

// Every section shares this frame. Its label, title and intro come from the editable copy.
// `split` keeps the heading in view beside a long list. `wide` puts the title left and the intro right. `deep` puts the section on the deep field.
export default function Section({ id, title, intro, children, action, extra, split = false, wide = false, deep = false }) {
  const { isTitle, shaded, defer } = useContext(PageContext)
  const { content, mode } = usePortfolio()
  const text = content.copy.sections[id]?.[mode] ?? {}
  const heading = text.title || title
  const lead = text.intro || intro

  if (isTitle) {
    return (
      <section id={id} aria-labelledby={`${id}-title`}>
        <Opening id={id} label={text.label} heading={heading} lead={lead} action={action} extra={extra} />
        <Container className="overflow-x-clip pb-section pt-14 sm:pt-20">{children}</Container>
      </section>
    )
  }

  const Frame = deep ? Deep : 'section'
  return (
    <Frame {...(deep && { as: 'section' })} id={id} aria-labelledby={`${id}-title`} className={cn('overflow-x-clip', !deep && shaded && 'bg-sunken', defer && 'defer-render')}>
      <Container className={cn('py-section', split && 'grid gap-10 lg:grid-cols-12 lg:gap-12')}>
        <Reveal className={split ? 'lg:sticky lg:top-28 lg:col-span-4 lg:self-start' : wide ? 'grid items-end gap-6 lg:grid-cols-12 lg:gap-12' : 'mx-auto flex max-w-3xl flex-col items-center text-center'}>
          <div className={wide ? 'max-w-2xl lg:col-span-7' : undefined}>
            {text.label && <p className="eyebrow">{text.label}</p>}
            <h2 id={`${id}-title`} className="heading mt-3 text-h2">{whole(heading)}</h2>
          </div>
          {(lead || action || extra) && (
            <div className={split ? 'mt-5' : wide ? 'flex flex-wrap items-center justify-between gap-5 lg:col-span-5' : 'mt-4 flex flex-col items-center gap-5'}>
              {lead && <p className="max-w-xl text-lead">{lead}</p>}
              {action}
              {extra}
            </div>
          )}
        </Reveal>
        <div className={split ? 'min-w-0 lg:col-span-8' : 'mt-10 sm:mt-14'}>{children}</div>
      </Container>
    </Frame>
  )
}
