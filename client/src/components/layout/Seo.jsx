import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { headTags, jsonForScript, pageMeta } from '../../utils/seo.js'

// Keeps the head in step with the page. The server writes the same tags for the first load.
export default function Seo() {
  const { config, content, mode } = usePortfolio()
  const { pathname } = useLocation()
  const meta = useMemo(() => pageMeta({ config, content }, pathname, mode), [config, content, pathname, mode])

  useEffect(() => {
    document.title = meta.title
    document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove())
    const nodes = headTags(meta).map(([tag, attrs]) => {
      const node = document.createElement(tag)
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v))
      return node
    })
    if (meta.jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = jsonForScript(meta.jsonLd)
      nodes.push(script)
    }
    nodes.forEach((node) => node.setAttribute('data-seo', ''))
    document.head.append(...nodes)
  }, [meta])

  return null
}
