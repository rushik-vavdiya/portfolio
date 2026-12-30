import { Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { preloadVisuals } from '../components/sections/heroVisuals.js'
import { preloadSections } from '../components/sections/registry.js'
import { pages, pageSections } from '../config/pages.js'
import MainLayout from '../layouts/MainLayout.jsx'
import NotFound from '../pages/NotFound.jsx'
import PortfolioPage from '../pages/PortfolioPage.jsx'
import { lazyWithPreload } from '../utils/lazy.jsx'

const ProjectDetails = lazyWithPreload(() => import('../pages/ProjectDetails.jsx'))
const ServicePage = lazyWithPreload(() => import('../pages/ServicePage.jsx'))
// Loaded only when someone opens /admin, so visitors don't download it.
const AdminApp = lazyWithPreload(() => import('../admin/AdminApp.jsx'))

const Fallback = () => <div aria-hidden="true" className="min-h-screen" />

// Fetches the code a path needs ahead of rendering it.
export function preloadRoute(pathname, limit = Infinity) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/admin') return AdminApp.preload()
  if (path.startsWith('/projects/')) return ProjectDetails.preload()
  if (path.startsWith('/services/')) return ServicePage.preload()
  const page = pages.find((p) => p.path === path)
  return page ? preloadSections(pageSections(page).slice(0, limit)) : Promise.resolve()
}

export default function AppRoutes() {
  // Fetch a page's code as soon as the visitor points at or focuses its link.
  useEffect(() => {
    const warm = (event) => {
      const link = event.target.closest?.('a[href^="/"]')
      if (link && !link.hasAttribute('download')) preloadRoute(link.pathname, 2).catch(() => {})
    }
    document.addEventListener('pointerover', warm, { passive: true })
    document.addEventListener('focusin', warm)
    return () => {
      document.removeEventListener('pointerover', warm)
      document.removeEventListener('focusin', warm)
    }
  }, [])

  // Once the first page has settled, fetch the other pages, so the menu never waits for the network.
  useEffect(() => {
    if (window.location.pathname.startsWith('/admin') || navigator.connection?.saveData) return
    const warm = () => {
      [...pages.map((p) => p.path), '/projects/x', '/services/x'].forEach((path) => preloadRoute(path).catch(() => {}))
      preloadVisuals().catch(() => {})
    }
    const start = () => (window.requestIdleCallback ? window.requestIdleCallback(warm, { timeout: 2500 }) : setTimeout(warm, 800))
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  return (
    <Routes>
      <Route element={<MainLayout />}>
        {pages.map((page) => (
          <Route key={page.id} path={page.path} element={<PortfolioPage key={page.id} pageId={page.id} />} />
        ))}
        <Route path="projects/:slug" element={<Suspense fallback={<Fallback />}><ProjectDetails /></Suspense>} />
        <Route path="services/:slug" element={<Suspense fallback={<Fallback />}><ServicePage /></Suspense>} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin" element={<Suspense fallback={null}><AdminApp /></Suspense>} />
    </Routes>
  )
}
