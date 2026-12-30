import { Bug, Check, Rocket, Sparkles } from 'lucide-react'

const block = (n, className, children) => (
  <div className={`pw-block ${className}`} style={{ '--n': n }}>{children}</div>
)
const bars = [45, 70, 55, 85, 65, 100, 80]

// The product being built. `stage` runs from 0 (notes) to 5 (looked after); styles follow data-stage.
export default function ProcessWindow({ stage, notes }) {
  return (
    <div aria-hidden="true" className="pw card overflow-hidden" data-stage={stage}>
      <div className="flex items-center gap-3 border-b border-line px-4 py-3 text-xs font-semibold">
        <span className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-line-strong" />)}</span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-paper px-3 py-1 text-faint">{stage >= 4 ? 'your-product.com' : 'preview'}</span>
        <span className="pw-live flex items-center gap-1.5 text-success"><span className="pw-pulse size-2 rounded-full bg-success" />Live</span>
      </div>

      <div className="relative h-64 bg-paper p-3 sm:h-80 sm:p-4">
        <div className="grid h-full grid-cols-[2.5rem_1fr] gap-3 sm:grid-cols-[4rem_1fr]">
          {block(0, 'row-span-1')}
          <div className="grid min-h-0 grid-rows-[2rem_1fr_2fr] gap-3">
            {block(1, '')}
            <div className="grid grid-cols-3 gap-3">{[2, 3, 4].map((n) => <div key={n} className="pw-block" style={{ '--n': n }} />)}</div>
            <div className="grid min-h-0 grid-cols-5 gap-3">
              {block(5, 'col-span-3 flex items-end gap-1.5 p-3', bars.map((h, i) => <span key={i} className="pw-bar flex-1" style={{ height: `${h}%`, '--n': i }} />))}
              {block(6, 'col-span-2 flex flex-col justify-center gap-3 p-3', [80, 60, 70, 45].map((w) => <span key={w} className="pw-line" style={{ width: `${w}%` }} />))}
            </div>
          </div>
        </div>

        <div className="pw-notes pointer-events-none absolute inset-0 flex items-center justify-center gap-3 p-4">
          {notes.map((note, n) => <span key={n} className="pw-note" style={{ '--n': n }}>{note}</span>)}
        </div>

        <div className="pw-test pointer-events-none absolute inset-0">
          <span className="pw-scan"><span /></span>
          <span className="pw-bug"><Bug className="size-5" /></span>
          {['left-1/4 top-1/3', 'left-2/3 top-1/4', 'left-1/2 top-3/4'].map((at, n) => <span key={at} className={`pw-tick ${at}`} style={{ '--n': n }}><Check className="size-4" /></span>)}
        </div>

        <span className="pw-rocket"><Rocket className="size-7" /></span>
        <span className="pw-toast"><Sparkles className="size-4 text-accent" />Update shipped</span>
      </div>
    </div>
  )
}
