import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'

// Links a statement to the project behind it. Renders nothing if that project is gone.
export default function ProjectLink({ slug, label, className }) {
  const { content } = usePortfolio()
  const project = content.projects.find((p) => p.slug === slug)
  if (!project) return null
  return (
    <Link to={`/projects/${slug}`} className={cn('link', className)}>
      <span>{label && <span className="font-normal text-body">{label} </span>}{project.name}</span>
      <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
    </Link>
  )
}
