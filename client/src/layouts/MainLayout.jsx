import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import ErrorBoundary from '../components/common/ErrorBoundary.jsx'
import Footer from '../components/layout/Footer.jsx'
import ModeSwitch from '../components/navigation/ModeSwitch.jsx'
import Header from '../components/navigation/Header.jsx'
import { usePortfolio } from '../hooks/usePortfolio.js'
import ScrollManager from '../routes/ScrollManager.jsx'

export default function MainLayout() {
  const { pathname } = useLocation()
  const { content, mode } = usePortfolio()
  const page = useRef(null)
  const view = `${pathname}|${mode}`
  const previous = useRef(view)

  // Only later navigations and view switches animate, so the first page paints immediately.
  useLayoutEffect(() => {
    if (previous.current === view) return
    previous.current = view
    const node = page.current
    if (!node) return
    node.classList.remove('page-enter')
    void node.offsetWidth
    node.classList.add('page-enter')
    const done = (e) => e.target === node && node.classList.remove('page-enter')
    node.addEventListener('animationend', done)
    return () => node.removeEventListener('animationend', done)
  }, [view])

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-md bg-ink px-4 py-3 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:left-3 focus:top-3">{content.copy.navigation.skip}</a>
      <ScrollManager />
      <ModeSwitch />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <div key={pathname} ref={page}>
          <ErrorBoundary><Outlet /></ErrorBoundary>
        </div>
      </main>
      <Footer />
    </>
  )
}
