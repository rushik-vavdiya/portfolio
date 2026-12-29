import { cn } from '../../utils/cn.js'

export default function Badge({ children, className }) {
  return <span className={cn('chip border-dashed text-faint', className)}>{children}</span>
}
