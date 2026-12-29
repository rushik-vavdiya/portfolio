import { usePortfolio } from '../../hooks/usePortfolio.js'

export default function Tags({ items, label }) {
  const fallback = usePortfolio().content.copy.accessibility.technologies
  if (!items?.length) return null
  return (
    <ul aria-label={label ?? fallback} className="flex flex-wrap gap-1.5">
      {items.map((item, i) => <li key={`${i}-${item}`} className="chip">{item}</li>)}
    </ul>
  )
}
