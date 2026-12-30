import { Bug, Check, CreditCard, Database, FileText, Monitor, Rocket, Server, ShieldCheck, Undo2, Wifi } from 'lucide-react'

// One picture per stage, each drawn from what that stage is about. Styles rest on the finished picture.
const d = (seconds) => ({ animationDelay: `${seconds}s` })

// Understand: questions are asked and answered, and the answers become a written scope.
function Interview() {
  const talk = [['Who will use it?', 'Staff at the counter'], ['How is it done today?', 'Paper and phone calls'], ['What is success?', 'No double entry']]
  return (
    <div className="grid w-full max-w-lg grid-cols-[1.5fr_1fr] items-center gap-3 sm:gap-6">
      <div className="flex flex-col gap-1.5">
        {talk.map(([ask, answer], i) => (
          <div key={ask} className="flex flex-col gap-1.5">
            <span className="ps-say ps-box self-start rounded-bl-none px-2.5 py-1" style={d(i * 1.1)}>{ask}</span>
            <span className="ps-say self-end rounded-xl rounded-br-none bg-accent px-2.5 py-1 text-on-accent" style={d(i * 1.1 + 0.5)}>{answer}</span>
          </div>
        ))}
      </div>
      <div className="ps-box flex flex-col gap-2 p-3">
        <FileText className="size-6 text-accent" />
        <span className="text-ink">Scope</span>
        {[100, 75, 90].map((w, i) => <span key={w} className="ps-write h-1.5 rounded-full bg-accent" style={{ width: `${w}%`, ...d(i * 1.1 + 0.9) }} />)}
      </div>
    </div>
  )
}

// Design: tables appear and the relations between them are drawn.
function Schema() {
  const table = (name, fields, at, delay) => (
    <div className={`ps-drop ps-box absolute w-[34%] overflow-hidden ${at}`} style={d(delay)}>
      <p className="bg-accent px-2 py-1 text-on-accent">{name}</p>
      {fields.map((f) => <p key={f} className="border-t border-line px-2 py-0.5">{f}</p>)}
    </div>
  )
  return (
    <div className="relative h-56 w-full max-w-md">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full fill-none stroke-accent">
        {['M34 14 H50 V44 H66', 'M17 27 V86 H33', 'M83 57 V86 H67'].map((path, i) => <path key={path} d={path} pathLength="1" strokeWidth="0.6" className="ps-draw" style={d(1 + i * 0.6)} />)}
      </svg>
      {table('users', ['id', 'role'], 'left-0 top-0', 0)}
      {table('orders', ['user_id', 'total'], 'right-0 top-[30%]', 0.25)}
      {table('items', ['order_id', 'qty'], 'left-[33%] bottom-0', 0.5)}
    </div>
  )
}

// Build: one request goes from the screen to the database and back.
function Slice() {
  const layers = [[Monitor, 'Screen'], [Server, 'Server'], [Database, 'Database']]
  return (
    <div className="relative w-full max-w-sm pl-8">
      <span className="absolute bottom-5 left-2.5 top-5 w-px bg-line-strong" />
      <span className="ps-request absolute bottom-5 left-1 top-5 w-3.5"><span className="block size-3.5 -translate-y-1/2 rounded-full bg-accent" /></span>
      <div className="flex flex-col gap-4">
        {layers.map(([Icon, name], i) => (
          <div key={name} className="ps-slide ps-box flex items-center gap-3 px-4 py-3" style={d(i * 0.35)}>
            <Icon className="size-5 text-accent" /><span className="text-ink">{name}</span>
            <Check className="ps-pop ml-auto size-4 text-success" style={d(1.6 + i * 0.5)} />
          </div>
        ))}
      </div>
    </div>
  )
}

// Break: a payment button is clicked twice, and other rough cases are turned away.
function Attack() {
  const cases = [[CreditCard, 'Second charge ignored'], [ShieldCheck, 'Wrong role refused'], [Wifi, 'Slow line handled']]
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="relative">
        <span className="ps-press block rounded-lg bg-accent px-8 py-2.5 text-sm text-on-accent">Pay now</span>
        <span className="ps-ripple absolute inset-0 rounded-lg border-2 border-danger" />
        <Bug className="ps-bug absolute -right-9 -top-3 size-6 text-danger" />
      </div>
      <ul className="w-full space-y-2">
        {cases.map(([Icon, label], i) => (
          <li key={label} className="ps-shake ps-box flex items-center gap-3 px-3 py-2" style={d(1.3 + i * 0.8)}>
            <Icon className="size-4 text-accent" /><span className="text-ink">{label}</span><Check className="ml-auto size-4 text-success" />
          </li>
        ))}
      </ul>
    </div>
  )
}

// Launch: the deploy log runs, the rocket leaves, and the way back stays ready.
function Deploy() {
  return (
    <div className="grid w-full max-w-lg grid-cols-[1fr_auto] items-center gap-4">
      <div className="space-y-2 rounded-xl bg-[#0b1210] p-4 font-mono text-[#cfe8d8]">
        {['$ deploy', 'domain  connected', 'hosting ready', 'settings loaded', 'status  LIVE'].map((line, i) => <p key={line} className="ps-type whitespace-pre" style={d(i * 0.55)}>{line}</p>)}
        <p className="ps-say flex items-center gap-1.5 text-[#8fb2ff]" style={d(3.2)}><Undo2 className="size-3.5" />rollback ready</p>
      </div>
      <div className="relative flex h-52 w-16 items-start justify-center overflow-hidden">
        <span className="ps-launch flex size-14 items-center justify-center rounded-full bg-accent text-on-accent"><Rocket className="size-7" /></span>
      </div>
    </div>
  )
}

// Look after: a heartbeat keeps running while versions and fixes arrive.
function Care() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <svg viewBox="0 0 300 60" className="w-full fill-none stroke-success">
        <path pathLength="1" d="M0 30H60L72 30 82 8 94 52 104 30H170L182 30 192 8 204 52 214 30H300" strokeWidth="2.5" strokeLinejoin="round" className="ps-beat" />
      </svg>
      <div className="relative flex justify-between">
        <span className="ps-write absolute inset-x-3 top-2 h-0.5 bg-accent" />
        {['v1.0', 'v1.1', 'v1.2'].map((v, i) => (
          <span key={v} className="ps-pop relative flex flex-col items-center gap-1.5 text-ink" style={d(i * 0.9)}><span className="size-4.5 rounded-full border-4 border-accent bg-paper" />{v}</span>
        ))}
      </div>
      <div className="ps-say ps-box flex items-center gap-3 px-3 py-2.5" style={d(2.6)}>
        <Bug className="size-4 text-danger" /><span className="text-ink">Reported by a user</span>
        <span className="ps-pop ml-auto flex items-center gap-1 text-success" style={d(3.5)}><Check className="size-4" />Fixed</span>
      </div>
    </div>
  )
}

const scenes = { search: Interview, pen: Schema, code: Slice, shield: Attack, rocket: Deploy, support: Care }
const order = Object.values(scenes)

export default function ProcessScene({ icon, index }) {
  const Scene = scenes[icon] ?? order[index % order.length]
  return (
    <div aria-hidden="true" className="ps card flex h-72 items-center justify-center overflow-hidden bg-paper p-3 text-xs font-semibold sm:h-80 sm:p-6">
      {/* The key starts each scene from the beginning. */}
      <div key={index} className="flex w-full justify-center"><Scene /></div>
    </div>
  )
}
