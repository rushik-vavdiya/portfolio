import { cn } from '../../utils/cn.js'

// A top-level band such as the header, a page opening or the footer. It uses the page's own background.
export default function Deep({ as: Element = 'div', className, children, ...props }) {
  return <Element className={cn('deep', className)} {...props}>{children}</Element>
}
