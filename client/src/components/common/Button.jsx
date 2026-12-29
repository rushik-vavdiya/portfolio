import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn.js'

const base = 'btn inline-flex cursor-pointer items-center justify-center gap-2 rounded-full text-center font-semibold disabled:cursor-not-allowed disabled:opacity-50'
const variants = {
  primary: 'bg-ink text-paper hover:bg-accent hover:text-on-accent',
  accent: 'bg-accent text-on-accent hover:bg-ink hover:text-paper',
  secondary: 'border border-line-strong text-ink hover:border-ink',
  ghost: 'text-ink underline decoration-line-strong decoration-dashed decoration-2 underline-offset-8 hover:text-accent hover:decoration-accent',
}
const sizes = { md: 'min-h-11 py-2 text-sm', lg: 'min-h-13 py-3 text-base' }
const padding = { md: 'px-5', lg: 'px-7' }

// Renders a router link (`to`), an anchor (`href`) or a button.
export default function Button({ to, href, variant = 'primary', size = 'md', icon: Icon, className, children, ...props }) {
  const classes = cn(base, variants[variant], sizes[size], variant === 'ghost' ? 'px-1' : padding[size], className)
  const inner = (
    <>
      {children}
      {Icon && <Icon className="btn-icon size-4 shrink-0" aria-hidden="true" />}
    </>
  )
  if (to) return <Link to={to} className={classes} {...props}>{inner}</Link>
  if (href) return <a href={href} className={classes} {...props}>{inner}</a>
  return <button type="button" className={classes} {...props}>{inner}</button>
}
