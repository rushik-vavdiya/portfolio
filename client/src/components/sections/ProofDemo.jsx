import { Car, Check, Globe, Lock, Server, ShieldCheck, X } from 'lucide-react'
import { usePlayInView } from '../../hooks/useInView.js'

// A small looping picture of each claim. Without motion it rests on the finished state.
function Race() {
  const user = (who, result, Icon, side) => (
    <div className={`pf-${side} flex min-w-0 flex-col items-center gap-2`}>
      <span className="pf-box px-3 py-1.5 text-ink">User {who}</span>
      <span className={`pf-${side}-result flex items-center gap-1 ${side === 'a' ? 'text-success' : 'text-danger'}`}><Icon className="size-3.5" />{result}</span>
    </div>
  )
  return (
    <div className="grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-3">
      {user('A', 'Booked', Check, 'a')}
      <div className="pf-box relative flex flex-col items-center gap-1 px-5 py-3 text-ink">
        <Car className="size-6 text-accent" />12–14 May
        <span className="pf-lock absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-accent text-on-accent"><Lock className="size-3.5" /></span>
      </div>
      {user('B', 'Refused', X, 'b')}
    </div>
  )
}

// One square for each test named in the claim.
function Tests({ text }) {
  const total = Math.min(Number(text.match(/\d+/)?.[0]) || 48, 120)
  const squares = (colour) => (
    <div className="flex flex-wrap gap-1">
      {Array.from({ length: total }, (_, i) => <span key={i} className={`size-2.5 rounded-[3px] ${colour}`} />)}
    </div>
  )
  return (
    <div className="w-full max-w-sm">
      <div className="relative">
        {squares('bg-line-strong')}
        <div className="pf-run absolute inset-0">{squares('bg-success')}</div>
      </div>
      <p className="pf-pass mt-3 flex items-center gap-1.5 text-success"><Check className="size-3.5" />{total} passed</p>
    </div>
  )
}

function Apps() {
  return (
    <div className="w-full max-w-md">
      <div className="flex items-end">
        <div className="min-w-0 flex-[3]">
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className="flex flex-col items-center">
                <span className="pf-app pf-box w-full whitespace-nowrap py-1.5 text-center text-ink" style={{ '--n': n }}>App {n}</span>
                <span className="h-4 w-px bg-line-strong" />
              </span>
            ))}
          </div>
          <p className="pf-box border-accent py-2 text-center text-ink">One codebase</p>
        </div>
        <span className="pf-wire mb-4 flex-1"><span className="pf-send" /></span>
        <span className="pf-crm pf-box shrink-0 px-3 py-2 text-ink">CRM</span>
      </div>
      <p className="mt-3 text-center">API and signed webhooks</p>
    </div>
  )
}

function Live() {
  const end = (Icon, label) => (
    <span className="pf-box flex shrink-0 flex-col items-center gap-1 px-3 py-3 text-ink"><Icon className="size-5 text-accent" />{label}</span>
  )
  return (
    <div className="w-full max-w-md">
      <div className="flex items-center">
        {end(Globe, 'Web app')}
        <span className="flex min-w-0 flex-1 flex-col gap-4">
          <span className="pf-wire"><span className="pf-send" /></span>
          <span className="pf-wire"><span className="pf-back" /></span>
        </span>
        {end(Server, 'API')}
      </div>
      <p className="mt-3 flex items-center justify-center gap-2"><span className="pf-online size-2 rounded-full bg-success" />Online</p>
    </div>
  )
}

function Checked() {
  return (
    <span className="relative flex size-16 items-center justify-center rounded-full bg-accent-soft text-accent">
      <span className="pf-ring absolute inset-0 rounded-full border-2 border-accent" />
      <ShieldCheck className="size-8" />
    </span>
  )
}

const demos = { race: Race, tests: Tests, apps: Apps, live: Live }

export default function ProofDemo({ name, text }) {
  const ref = usePlayInView()
  const Demo = demos[name] ?? Checked
  return (
    <div ref={ref} aria-hidden="true" className="pf flex min-h-48 items-center justify-center border-b border-line bg-paper p-5 text-xs font-semibold">
      <Demo text={text} />
    </div>
  )
}
