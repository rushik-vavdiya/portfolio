import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { cn } from '../utils/cn.js'
import { isHex, fullHex, paletteOf, palettes, softDark, softLight, textOn } from '../utils/theme.js'
import Field from './Field.jsx'
import { labelOf } from './names.js'

const MODES = ['job', 'freelance']
const pick = ({ deep, light, dark }) => ({ deep, light: { ...light }, dark: { ...dark } })

// A small drawing of the site in the given colours.
function Sample({ theme, large }) {
  const { deep, light, dark } = theme
  const h = large ? 'h-40' : 'h-24'
  return (
    <span aria-hidden="true" className={cn('grid grid-cols-[3fr_2fr] overflow-hidden rounded-md border border-line', h)}>
      <span className="flex flex-col justify-center gap-2 px-4" style={{ background: deep }}>
        <span className="font-display text-xl leading-none text-white">Your work</span>
        <span className="h-0.5 w-20" style={{ background: `repeating-linear-gradient(90deg, ${dark.accent} 0 8px, transparent 8px 13px)` }} />
        <span className="self-start rounded-full px-3 py-1 text-xs font-semibold" style={{ background: dark.accent, color: isHex(fullHex(dark.accent)) ? textOn(fullHex(dark.accent)) : '#fff' }}>Button</span>
      </span>
      <span className="flex flex-col justify-center gap-2 px-4" style={{ background: `color-mix(in srgb, ${deep} 4%, #fff)` }}>
        <span className="text-xs font-semibold" style={{ color: light.accent }}>Label</span>
        <span className="h-1.5 w-full rounded-full bg-[#131616]" />
        <span className="h-1.5 w-2/3 rounded-full" style={{ background: light.accentSoft }} />
      </span>
    </span>
  )
}

// Ready-made combinations and custom colours, set separately for each view.
export default function ThemeEditor({ value, sample, onChange, context }) {
  const [mode, setMode] = useState('job')
  const theme = value[mode]
  const chosen = paletteOf(theme)
  const other = MODES.find((m) => m !== mode)
  const same = JSON.stringify(pick(value.job)) === JSON.stringify(pick(value.freelance))
  const bad = (m) => Object.keys(context.errors ?? {}).some((k) => k.startsWith(`config-theme-${m}-`))

  // Search results and errors can point at a colour of the other view.
  useEffect(() => {
    const target = MODES.find((m) => context.focus?.startsWith(`config-theme-${m}-`))
    if (target) setMode(target)
  }, [context.focus])

  const set = (next) => onChange({ ...value, [mode]: next })
  const accent = (scheme, soft) => (color) => set({ ...theme, [scheme]: { accent: color, accentSoft: isHex(fullHex(color)) ? soft(color) : theme[scheme].accentSoft } })

  const colors = [
    { key: 'deep', path: ['deep'], value: theme.deep, change: (deep) => set({ ...theme, deep }), label: 'Main colour', note: 'Header, page openings, project panels and footer.' },
    { key: 'light', path: ['light', 'accent'], value: theme.light.accent, change: accent('light', softLight), label: 'Accent on light areas', note: 'Labels, links, icons and the logo.' },
    { key: 'dark', path: ['dark', 'accent'], value: theme.dark.accent, change: accent('dark', softDark), label: 'Accent on dark areas', note: 'Hero highlight, main buttons and dark mode.' },
  ]

  return (
    <div className="space-y-8">
      <div role="group" aria-label="View" className="inline-flex gap-1 rounded-md border border-line-strong p-0.5">
        {MODES.map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={cn('min-h-10 cursor-pointer rounded px-4 text-sm font-semibold', mode === m ? 'bg-ink text-paper' : 'text-body hover:text-ink')}>
            {labelOf(m)}{bad(m) && <span className="ml-2 text-xs">Needs attention</span>}
          </button>
        ))}
      </div>

      <fieldset>
        <legend className="title">Colour combinations</legend>
        <p className="mt-1 text-sm">Pick one, check it with Preview, then publish.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {palettes.map((p) => {
            const on = chosen?.id === p.id
            return (
              <button key={p.id} type="button" aria-pressed={on} onClick={() => set(pick(p))} className={cn('cursor-pointer rounded-lg border-2 bg-card p-2 text-left', on ? 'border-ink' : 'border-line hover:border-line-strong')}>
                <Sample theme={p} />
                <span className="flex min-h-10 items-center justify-between gap-2 px-2 pt-1 text-sm font-semibold text-ink">{p.name}{on && <Check className="size-4" aria-hidden="true" />}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="card p-4 sm:p-6">
        <h2 className="title">Your own colours</h2>
        <p className="mt-1 text-sm">{chosen ? `Using ${chosen.name}. Change any colour to make your own.` : 'Using custom colours.'}</p>
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            {colors.map((c) => (
              <div key={c.key}>
                <Field value={c.value} sample="" onChange={c.change} path={['config', 'theme', mode, ...c.path]} context={context} label={c.label} />
                <p className="mt-1.5 text-xs text-faint">{c.note}</p>
              </div>
            ))}
          </div>
          <Sample theme={theme} large />
        </div>
        <button type="button" disabled={same} onClick={() => onChange({ ...value, [other]: pick(theme) })} className="mt-6 min-h-11 cursor-pointer rounded-md border border-line-strong px-4 text-sm font-semibold text-ink hover:border-ink disabled:cursor-default disabled:text-faint">
          {same ? 'Both views use these colours' : `Use these colours for the ${labelOf(other).toLowerCase()} too`}
        </button>
      </div>

      <div className="card grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
        {['defaultScheme', 'allowToggle'].map((k) => (
          <Field key={k} value={value[k]} sample={sample[k]} onChange={(next) => onChange({ ...value, [k]: next })} path={['config', 'theme', k]} context={context} label={labelOf(k)} />
        ))}
      </div>
    </div>
  )
}
