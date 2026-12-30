import { usePortfolio } from '../../hooks/usePortfolio.js'
import { cn } from '../../utils/cn.js'
import Image from './Image.jsx'

const Bar = ({ className }) => <div className={cn('rounded-sm bg-line', className)} />

// Abstract interface sketches, shown until a real screenshot is set on the project.
const layouts = {
  commerce: (
    <div className="flex h-full flex-col gap-2">
      <div className="flex justify-between"><Bar className="h-2 w-14 bg-ink/70" /><Bar className="h-2 w-24" /></div>
      <div className="grid flex-1 grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <div className={cn('flex-1 rounded-sm', i === 1 ? 'bg-accent/25' : 'bg-sunken')} />
            <Bar className="h-1.5 w-3/4" /><Bar className="h-1.5 w-1/3 bg-ink/40" />
          </div>
        ))}
      </div>
    </div>
  ),
  booking: (
    <div className="grid h-full grid-cols-3 gap-3">
      <div className="space-y-2"><Bar className="h-2 w-3/4 bg-ink/70" /><Bar className="h-1.5" /><Bar className="h-1.5 w-2/3" /><Bar className="mt-4 h-6 bg-accent" /></div>
      <div className="col-span-2 grid grid-cols-5 grid-rows-4 gap-1.5">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className={cn('rounded-sm border border-line', [2, 8, 11].includes(i) ? 'bg-accent/25' : 'bg-card')} />
        ))}
      </div>
    </div>
  ),
  erp: (
    <div className="flex h-full gap-3">
      <div className="w-1/6 space-y-2 border-r border-line pr-2">{[0, 1, 2, 3].map((i) => <Bar key={i} className={cn('h-1.5', i === 0 && 'bg-ink/70')} />)}</div>
      <div className="flex flex-1 flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-9 rounded-sm border border-line p-1.5"><Bar className="h-1.5 w-1/2" /><Bar className="mt-1.5 h-2 w-3/4 bg-ink/60" /></div>)}</div>
        <div className="flex flex-1 items-end gap-2 rounded-sm border border-line p-2">
          {[45, 70, 55, 85, 60, 95, 75, 50].map((h, i) => <div key={i} className={cn('flex-1 rounded-sm', i === 5 ? 'bg-accent' : 'bg-accent/25')} style={{ height: `${h}%` }} />)}
        </div>
      </div>
    </div>
  ),
}

export default function ProjectVisual({ project, className, sizes = '(min-width: 1024px) 50vw, 100vw', priority, eager }) {
  const t = usePortfolio().content.copy.accessibility
  if (project.image) {
    return <Image src={project.image} alt={project.imageAlt || `${t.screenshot} ${project.name}`} sizes={sizes} priority={priority} {...(eager && { loading: 'eager' })} width={1440} height={900} className={cn('aspect-[16/10] w-full object-cover object-top', className)} />
  }
  return (
    <div role="img" aria-label={`${t.sketch} ${project.name}`} className={cn('relative aspect-[16/10] overflow-hidden bg-sunken bg-grid', className)}>
      <div className="absolute inset-x-[8%] bottom-0 top-[13%] flex flex-col overflow-hidden rounded-t-md border border-b-0 border-line-strong bg-card shadow-soft transition-transform duration-500 group-hover:-translate-y-1.5">
        <div className="flex gap-1 border-b border-line px-2.5 py-2">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-line-strong" />)}</div>
        <div className="min-h-0 flex-1 p-3">{layouts[project.visual] ?? layouts.erp}</div>
      </div>
    </div>
  )
}
