import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import { themeVars } from '../../utils/theme.js'

// An area on the deep field. It uses the dark palette in both themes, with the view's own light accent.
export default function Deep({ as: Element = 'div', className, style, children, ...props }) {
  const { config, mode } = usePortfolio()
  return (
    <Element data-theme="dark" className={cn('deep', className)} style={{ ...themeVars(config.theme[mode], 'dark'), ...style }} {...props}>
      {children}
    </Element>
  )
}
