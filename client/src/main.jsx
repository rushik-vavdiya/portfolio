import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { PortfolioProvider } from './context/PortfolioContext.jsx'
import { readVisitorMode, validMode } from './hooks/useVisitorMode.js'
import { preloadRoute } from './routes/AppRoutes.jsx'
import { cachedContent, embeddedContent, fetchContent, resolve } from './services/portfolioService.js'
import { readPreview } from './utils/preview.js'
import './index.css'

const root = document.getElementById('root')
const preview = readPreview()
const embedded = embeddedContent()
const cached = cachedContent()
const mode = preview ? validMode(new URLSearchParams(window.location.search).get('mode')) : readVisitorMode()

// Hydrate only when the prerendered page matches what this visitor should see.
const rendered = root.dataset.mode
const config = resolve('config', (embedded ?? cached)?.config)
const shownMode = (config.allowVisitorModeSwitch && mode) || config.activeMode
const stale = !embedded && cached && Object.keys(cached).length > 0
const hydrate = !preview && Boolean(rendered) && !stale && rendered === shownMode
const initial = preview ?? embedded ?? cached ?? {}
if (!preview) fetchContent().catch(() => {})

const app = (
  <StrictMode>
    <BrowserRouter>
      <PortfolioProvider initial={initial} initialMode={mode} preview={Boolean(preview)}>
        <App />
      </PortfolioProvider>
    </BrowserRouter>
  </StrictMode>
)

if (hydrate) {
  preloadRoute(window.location.pathname).then(
    () => hydrateRoot(root, app),
    () => createRoot(root).render(app),
  )
} else {
  root.replaceChildren()
  createRoot(root).render(app)
  preloadRoute(window.location.pathname).catch(() => {})
}
