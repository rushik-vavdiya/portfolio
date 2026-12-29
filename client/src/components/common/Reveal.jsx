import { useReveal } from '../../hooks/useInView.js'
import { cn } from '../../utils/cn.js'

export default function Reveal({ as: Element = 'div', delay = 0, className, children, ...props }) {
  const ref = useReveal()
  return (
    <Element ref={ref} className={cn('reveal', className)} style={delay ? { '--reveal-delay': `${delay}ms` } : undefined} {...props}>
      {children}
    </Element>
  )
}
