import { useState } from 'react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import ProjectCard from '../cards/ProjectCard.jsx'
import Section from '../common/Section.jsx'

export default function Projects() {
  const { content } = usePortfolio()
  const groups = [...new Set(content.projects.map((p) => p.group).filter(Boolean))]
  const [group, setGroup] = useState('')
  const shown = content.projects.filter((p) => !group || p.group === group)

  return (
    <Section id="projects">
      {groups.length > 1 && (
        <div role="group" aria-label={content.copy.accessibility.filterProjects} className="mb-10 flex flex-wrap justify-center gap-2">
          {['', ...groups].map((name) => (
            <button key={name} type="button" aria-pressed={group === name} onClick={() => setGroup(name)} className={cn('press min-h-11 cursor-pointer rounded-full border px-5 text-sm font-semibold', group === name ? 'border-ink bg-ink text-paper' : 'border-line-strong text-ink hover:border-ink')}>
              {name || content.copy.labels.filterAll}
            </button>
          ))}
        </div>
      )}
      <div key={group} className={cn('space-y-grid', group && 'fade-in')}>
        {shown.map((project, i) => <ProjectCard key={project.slug} project={project} priority={i === 0} number={i + 1} />)}
      </div>
    </Section>
  )
}
