import { Link } from 'react-router-dom'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Section from '../common/Section.jsx'

const cell = 'block py-1.5 align-top md:table-cell md:border-t md:border-line-strong md:px-4 md:py-7 md:first:pl-0'

// A real table on wide screens. On phones each row stacks; the roles keep it a table for screen readers.
export default function Compare() {
  const { content } = usePortfolio()
  const { labels } = content.copy
  const small = (text) => <span aria-hidden="true" className="mr-2 text-sm text-faint md:hidden">{text}</span>
  return (
    <Section id="compare">
      <table role="table" className="block w-full text-left md:table">
        <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
          <tr role="row">
            {[labels.project, labels.madeFor, labels.builtWith, labels.live].map((t) => <th key={t} role="columnheader" scope="col" className="px-4 pb-4 text-sm font-semibold text-faint first:pl-0">{t}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block md:table-row-group">
          {content.projects.map((p) => (
            <tr key={p.slug} role="row" className="block border-t border-line-strong py-6 md:table-row">
              <th role="rowheader" scope="row" className={`${cell} font-normal`}><Link to={`/projects/${p.slug}`} className="heading text-h3 hover:text-accent">{p.name}</Link></th>
              <td role="cell" className={`${cell} md:w-1/5`}>{small(labels.madeFor)}{p.category}</td>
              <td role="cell" className={`${cell} md:w-2/5`}>{small(labels.builtWith)}{p.stack.join(', ')}</td>
              <td role="cell" className={cell}>
                {small(labels.live)}
                {p.liveUrl ? <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-ink underline underline-offset-4 hover:text-accent"><span aria-hidden="true" className="size-2 rounded-full bg-success" />{labels.liveStatus}</a> : labels.notLive}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
