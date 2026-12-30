import { ArrowUpRight } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import BrandIcon, { brandOf } from '../common/BrandIcon.jsx'
import Card from '../common/Card.jsx'
import Section from '../common/Section.jsx'
import Tags from '../common/Tags.jsx'

export default function GitHubActivity() {
  const { content, config } = usePortfolio()
  const { github } = content
  const { labels } = content.copy
  const profile = config.socialLinks.find((l) => l.url && brandOf(l) === 'github')?.url

  return (
    <Section id="github">
      <Card pad={false} className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-6 sm:p-8">
          <div className="flex min-w-0 items-center gap-3">
            <BrandIcon name="github" className="size-7 shrink-0 text-ink" />
            <div className="min-w-0">
              <p className="title truncate">{github.username}</p>
              <p className="text-sm text-faint">{github.repositories.length} {labels.repositories}</p>
            </div>
          </div>
          {profile && <a href={profile} target="_blank" rel="noreferrer" className="link">{labels.githubProfile}<ArrowUpRight className="size-4" aria-hidden="true" /></a>}
        </div>
        {github.languages.length > 0 && <div className="border-b border-line px-6 py-5 sm:px-8"><Tags items={github.languages} /></div>}
        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {github.repositories.map((repo, i) => (
            <li key={i} className="flex">
              <a href={repo.url} target="_blank" rel="noreferrer" className="fill group flex w-full min-w-0 flex-col bg-card p-6 sm:p-8">
                <span className="flex items-start justify-between gap-3">
                  <span className="title min-w-0 break-words">{repo.name}</span>
                  <ArrowUpRight className="nudge size-4 shrink-0 text-faint" aria-hidden="true" />
                </span>
                <span className="mt-2">{repo.description}</span>
                <span className="mt-auto pt-4 text-caption text-faint">{repo.language}</span>
              </a>
            </li>
          ))}
        </ul>
      </Card>
    </Section>
  )
}
