import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Badge from '../common/Badge.jsx'
import Card from '../common/Card.jsx'
import Image from '../common/Image.jsx'

export default function TestimonialCard({ item, project, delay }) {
  const { labels, accessibility } = usePortfolio().content.copy
  return (
    <Card as="figure" delay={delay} className="flex flex-col">
      {item.isSample && <Badge className="mb-4 self-start">{labels.sample}</Badge>}
      <blockquote className="heading text-h3 leading-snug">“{item.feedback}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-6">
        {item.image ? (
          <Image src={item.image} alt={`${accessibility.portrait} ${item.name}`} width={44} height={44} sizes="44px" className="size-11 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft font-semibold text-accent">{item.name[0]}</span>
        )}
        <span className="text-sm">
          <span className="block font-semibold text-ink">{item.name}</span>
          <span className="block">{[item.designation, item.company].filter(Boolean).join(', ')}</span>
        </span>
      </figcaption>
      {project && (
        <p className="mt-4 border-t border-line pt-4 text-sm text-faint">
          {labels.projectReference}: <Link to={`/projects/${project.slug}`} className="font-semibold text-ink underline underline-offset-4 hover:text-accent">{project.name}</Link>
        </p>
      )}
    </Card>
  )
}
