import { useEffect, useState } from 'react'
import AppRoutes from './routes/AppRoutes.jsx'

// The first page's tags arrive in the HTML, so the updater loads after the page is ready.
function Head() {
  const [Seo, setSeo] = useState(null)
  useEffect(() => {
    import('./components/layout/Seo.jsx').then((m) => setSeo(() => m.default), () => {})
  }, [])
  return Seo && <Seo />
}

export default function App() {
  return (
    <>
      <Head />
      <AppRoutes />
    </>
  )
}
