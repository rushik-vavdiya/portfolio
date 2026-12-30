import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import { LogoMark } from '../common/Logo.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

function Side({ items, right }) {
  return (
    <ul className={cn('relative flex flex-col justify-around gap-6 max-lg:pl-8', right ? 'max-md:pt-6' : undefined)}>
      <span aria-hidden="true" className={cn('stitch-y absolute inset-y-6 left-0 max-lg:inset-y-0', !right && 'lg:left-auto lg:right-0')} />
      {items.map((item, i) => (
        <li key={i} className={cn('relative flex items-center gap-5', right && 'lg:flex-row-reverse')}>
          <div className={cn('min-w-0', right ? 'lg:w-3/5' : 'lg:w-3/5 lg:text-right')}>
            <Subheading className="heading text-h3">{item.name}</Subheading>
            <p>{item.use}</p>
            <p className="text-sm text-faint">{item.where}</p>
          </div>
          <span aria-hidden="true" className="stitch sewn absolute -left-8 top-4 w-5 lg:static lg:w-auto lg:flex-1" />
        </li>
      ))}
    </ul>
  )
}

// Services wired into one hub.
export default function Integrations() {
  const { content, brand } = usePortfolio()
  const half = Math.ceil(content.integrations.length / 2)
  return (
    <Section id="integrations">
      <Reveal className="grid md:grid-cols-2 md:gap-x-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-0">
        <Side items={content.integrations.slice(0, half)} />
        <div aria-hidden="true" className="hidden items-center lg:flex">
          <span className="stitch w-12" />
          <span className="flex size-44 items-center justify-center rounded-full border-2 border-accent bg-card">
            <LogoMark brand={brand} className="size-28 text-4xl" />
          </span>
          <span className="stitch w-12" />
        </div>
        <Side items={content.integrations.slice(half)} right />
      </Reveal>
    </Section>
  )
}
