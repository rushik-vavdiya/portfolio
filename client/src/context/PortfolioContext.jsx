import { useEffect, useMemo, useState } from 'react'
import { useVisitorMode } from '../hooks/useVisitorMode.js'
import { useColorScheme } from '../hooks/useColorScheme.js'
import { buildPortfolio, fetchContent } from '../services/portfolioService.js'
import { logoIcon } from '../utils/logos.js'
import { themeVars } from '../utils/theme.js'
import { PortfolioContext } from './portfolio-context.js'

const idle = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 200))
const cancelIdle = (id) => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id))

// `initial` is shown at once. The latest content is then fetched in the background.
export function PortfolioProvider({ children, initial = {}, initialMode, preview = false }) {
  const [saved, setSaved] = useState(initial)

  useEffect(() => {
    if (preview) return
    let live = true
    let checked = Date.now()
    const revalidate = () => {
      checked = Date.now()
      fetchContent()
        .then((next) => live && setSaved((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next)))
        .catch(() => {})
    }
    const task = idle(revalidate)
    const onVisible = () => document.visibilityState === 'visible' && Date.now() - checked > 60000 && revalidate()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      live = false
      cancelIdle(task)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [preview])

  return <Provider saved={saved} initialMode={initialMode} preview={preview}>{children}</Provider>
}

function Provider({ saved, children, initialMode, preview }) {
  const { config, content } = useMemo(() => buildPortfolio(saved), [saved])
  const [visitorMode, setMode] = useVisitorMode(initialMode)
  // A preview always shows the view the admin picked.
  const mode = ((preview || config.allowVisitorModeSwitch) && visitorMode) || config.activeMode
  const [scheme, toggleScheme] = useColorScheme(config.theme.defaultScheme, config.theme.allowToggle)

  const person = config.personalInformation
  const brandName = config.brand[mode].name || person.name
  const brandMark = config.brand[mode].monogram || person.monogram

  const brandLogo = config.brand[mode].logo
  const brandAccent = config.theme[mode].light.accent

  // The browser tab icon follows the view.
  useEffect(() => {
    const icon = document.querySelector('link[rel="icon"]')
    if (icon) {
      icon.removeAttribute('type')
      icon.href = logoIcon(brandLogo || '/favicon.svg', brandAccent)
    }
  }, [brandLogo, brandAccent])

  useEffect(() => {
    Object.entries(themeVars(config.theme[mode], scheme)).forEach(([name, color]) => document.documentElement.style.setProperty(name, color))
    // The browser bar matches the header.
    const header = document.querySelector('header')
    if (header) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(header).backgroundColor)
  }, [config.theme, mode, scheme])

  const value = useMemo(
    () => ({ config, content, brand: { name: brandName, monogram: brandMark, logo: brandLogo, accent: brandAccent }, mode, setMode, scheme, toggleScheme, sections: config.enabledSections[mode].filter((s) => s.enabled).map((s) => s.id) }),
    [config, content, brandName, brandMark, brandLogo, brandAccent, mode, setMode, scheme, toggleScheme],
  )

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}
