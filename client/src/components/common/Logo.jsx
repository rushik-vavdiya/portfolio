import { cn } from '../../utils/cn.js'
import { logoSvg } from '../../utils/logos.js'
import Image from './Image.jsx'

// The logo image, or the initials when no logo is set.
export function LogoMark({ brand, className }) {
  const svg = logoSvg(brand.logo, brand.accent)
  if (svg) return <span aria-hidden="true" className={cn('block shrink-0 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 [&>svg]:size-full', className)} dangerouslySetInnerHTML={{ __html: svg }} />
  return brand.logo ? (
    <Image src={brand.logo} alt="" width={40} height={40} sizes="56px" loading="eager" className={cn('shrink-0 rounded-full object-cover transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105', className)} />
  ) : (
    <span aria-hidden="true" className={cn('flex shrink-0 items-center justify-center rounded-full bg-ink font-display text-paper', className)}>{brand.monogram}</span>
  )
}

// The name in the serif face. `accent` picks out the last word, as in "Astrix Code".
export function Wordmark({ name, accent }) {
  const words = name.trim().split(/\s+/)
  const last = words.length > 1 ? words.pop() : null
  return (
    <>
      {words.join(' ')}
      {last && <> <span className={accent ? 'text-accent' : undefined}>{last}</span></>}
    </>
  )
}
