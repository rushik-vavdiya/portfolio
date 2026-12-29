import { cn } from '../../utils/cn.js'
import Reveal from './Reveal.jsx'

// The standard surface. `pad` adds the shared inner spacing and `lift` raises it on hover.
export default function Card({ as = 'div', pad = true, lift = false, className, children, ...props }) {
  return <Reveal as={as} className={cn('card', pad && 'card-pad', lift && 'card-lift', className)} {...props}>{children}</Reveal>
}
