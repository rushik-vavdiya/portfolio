import { usePlayInView } from '../../hooks/useInView.js'
import { usePortfolio } from '../../hooks/usePortfolio.js'

const WHITE = '#ffffff'
const INK = '#131a2b'
const MUTED = '#6b7488'
const SOFT = '#eef1f8'
const EDGE = '#dbe1ee'
const GREEN = '#1f9d60'
const ACCENT = 'var(--thread)'
const DEEP = 'var(--deep-base)'

const DRESS = 'M20 4h20l-3 16 13 36H10l13-36z'
const TEE = 'M18 6 4 16l7 12 7-4v30h24V24l7 4 7-12L42 6c-4 7-20 7-24 0z'
const TROUSERS = 'M16 4h28l5 52H35l-5-32-5 32H11z'

const Text = ({ size = 14, bold, fill = INK, ...props }) => <text fontSize={size} fontWeight={bold ? 700 : 500} fill={fill} {...props} />
const Panel = ({ x, y, w, h, r = 16 }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={WHITE} stroke={EDGE} />
const Tick = ({ x, y, r = 13 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={GREEN} />
    <path d={`M${-r * 0.45} 0l${r * 0.3} ${r * 0.32} ${r * 0.55} ${-r * 0.62}`} fill="none" stroke={WHITE} strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

// The message that closes each story.
const Toast = ({ x, y, w, title, note, step }) => (
  <g className={`lp-${step}`}>
    <Panel x={x} y={y} w={w} h={58} r={14} />
    <Tick x={x + 28} y={y + 29} />
    <Text x={x + 52} y={y + 25} bold>{title}</Text>
    <Text x={x + 52} y={y + 44} size={13} fill={MUTED}>{note}</Text>
  </g>
)

const Cursor = ({ name }) => (
  <g className={`lp-${name}`}><path d="M0 0l5 21 5-7 9-1z" fill={INK} stroke={WHITE} strokeWidth="2" strokeLinejoin="round" /></g>
)

// A shopper adds a tee to the cart and the order is placed.
function Store() {
  const shelf = [['Dress', '₹1,299', DRESS, ACCENT], ['Classic tee', '₹799', TEE, DEEP], ['Trousers', '₹1,099', TROUSERS, ACCENT]]
  return (
    <>
      <Panel x={40} y={26} w={400} h={288} />
      <Text x={60} y={62} size={18} bold>Your store</Text>
      <circle cx="402" cy="56" r="18" fill={SOFT} />
      <path d="M392 49h4l3 11h10l3-8h-14" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="401" cy="65" r="1.800" fill={INK} /><circle cx="408" cy="65" r="1.800" fill={INK} />
      <g className="lp-c"><circle cx="416" cy="42" r="10" fill={GREEN} /><Text x={416} y={46.500} size={12} bold fill={WHITE} textAnchor="middle">1</Text></g>
      {shelf.map(([name, price, d, fill], i) => (
        <g key={name} transform={`translate(${60 + i * 124} 86)`}>
          <rect width="112" height="208" rx="12" fill={WHITE} stroke={EDGE} />
          <rect x="8" y="8" width="96" height="98" rx="8" fill={SOFT} />
          <path d={d} transform="translate(26 27)" fill={fill} />
          <Text x={10} y={128} bold>{name}</Text>
          <Text x={10} y={148} fill={MUTED}>{price}</Text>
          <g className={i === 1 ? 'lp-press-1' : undefined}>
            <rect x="8" y="164" width="96" height="32" rx="16" fill={i === 1 ? ACCENT : SOFT} />
            <Text x={56} y={185} size={13} bold fill={i === 1 ? WHITE : INK} textAnchor="middle">Add to cart</Text>
          </g>
        </g>
      ))}
      <g transform="translate(210 113)"><path d={TEE} fill={DEEP} className="lp-fly" /></g>
      <Toast x={356} y={226} w={178} title="Order placed" note="₹799 · Paid" step="d" />
      <g transform="translate(262 268)"><Cursor name="cursor-1" /></g>
    </>
  )
}

const ROUTE = 'M322 214C352 150 398 226 436 174S478 124 500 118'

// Dates are chosen, the booking is confirmed, and the car sets off.
function Booking() {
  return (
    <>
      <Panel x={26} y={26} w={280} h={288} />
      <Text x={46} y={60} size={18} bold>Pick your dates</Text>
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <Text key={i} x={58 + i * 36} y={88} size={13} fill={MUTED} textAnchor="middle">{d}</Text>)}
      <rect x="78" y="164" width="140" height="30" rx="15" fill={ACCENT} className="lp-range" />
      {[...Array(30)].map((_, i) => <Text key={i} x={58 + (i % 7) * 36} y={116 + Math.floor(i / 7) * 34} textAnchor="middle">{i + 1}</Text>)}
      <g className="lp-b">{[16, 17, 18, 19].map((d, i) => <Text key={d} x={94 + i * 36} y={184} bold fill={WHITE} textAnchor="middle">{d}</Text>)}</g>
      <g className="lp-press-2">
        <rect x="46" y="266" width="222" height="34" rx="17" fill={DEEP} />
        <Text x={157} y={288} bold fill={WHITE} textAnchor="middle">Book now</Text>
      </g>
      <Panel x={290} y={54} w={244} h={186} />
      <path d="M298 110H526M298 182H526M372 62V232M458 62V232" stroke={SOFT} strokeWidth="13" />
      <path d={ROUTE} fill="none" stroke={ACCENT} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
      <circle cx="322" cy="214" r="7" fill={WHITE} stroke={ACCENT} strokeWidth="4" />
      <path d="M500 118c-17-20-16-41 0-41s17 21 0 41z" fill={ACCENT} /><circle cx="500" cy="93" r="6" fill={WHITE} />
      <g className="lp-car" style={{ offsetPath: `path("${ROUTE}")` }}>
        <rect x="-19" y="-11" width="38" height="22" rx="8" fill={DEEP} />
        <rect x="3" y="-7" width="8" height="14" rx="3" fill="#a9c1ff" /><rect x="-13" y="-7" width="5" height="14" rx="2" fill="#a9c1ff" />
      </g>
      <Toast x={318} y={252} w={216} title="Booking confirmed" note="Driver is on the way" step="d" />
      <g transform="translate(204 280)"><Cursor name="cursor-2" /></g>
    </>
  )
}

// A working day on one dashboard: sales grow, production moves, the invoice is made.
function Business() {
  const bars = [44, 66, 54, 86, 72, 108]
  return (
    <>
      <Panel x={30} y={26} w={456} h={288} />
      <path d="M46 26H86V314H46a16 16 0 0 1-16-16V42a16 16 0 0 1 16-16z" fill={DEEP} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="47" y={48 + i * 38} width="22" height="22" rx="7" fill={WHITE} opacity={i ? 0.28 : 1} />)}
      {[['Orders', '128'], ['Invoices', '96'], ['Staff', '14']].map(([label, value], i) => (
        <g key={label} className={`lp-${'abc'[i]}`}>
          <rect x={102 + i * 124} y="42" width="114" height="64" rx="12" fill={SOFT} />
          <Text x={116 + i * 124} y={65} size={13} fill={MUTED}>{label}</Text>
          <Text x={116 + i * 124} y={92} size={21} bold>{value}</Text>
        </g>
      ))}
      <rect x="102" y="118" width="176" height="180" rx="12" fill={WHITE} stroke={EDGE} />
      <Text x={116} y={143} bold>Sales</Text>
      {bars.map((h, i) => <rect key={i} x={117 + i * 25} y={284 - h} width="17" height={h} rx="5" fill={i === 5 ? ACCENT : '#bccbf5'} className={`lp-bar lp-bar-${i + 1}`} />)}
      <rect x="290" y="118" width="180" height="180" rx="12" fill={WHITE} stroke={EDGE} />
      <Text x={304} y={143} bold>Production</Text>
      {[['Cutting', 152], ['Stitching', 118], ['Packing', 74]].map(([label, w], i) => (
        <g key={label}>
          <Text x={304} y={170 + i * 38} size={13} fill={MUTED}>{label}</Text>
          <rect x="304" y={177 + i * 38} width="152" height="8" rx="4" fill={SOFT} />
          <rect x="304" y={177 + i * 38} width={w} height="8" rx="4" fill={i ? ACCENT : GREEN} className={`lp-fill lp-fill-${i + 1}`} />
        </g>
      ))}
      <Toast x={352} y={268} w={184} title="Invoice created" note="GST included" step="e" />
    </>
  )
}

// An assistant answers a customer while outside services switch on.
function Connect() {
  const rows = ['Payments', 'Live updates', 'File storage', 'Google sign-in']
  return (
    <>
      {rows.map((_, i) => {
        const d = `M276 170C316 170 312 ${58 + i * 75} 352 ${58 + i * 75}`
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={ACCENT} strokeWidth="2.500" strokeDasharray="5 6" />
            <circle r="6" fill={ACCENT} className={`lp-signal lp-signal-${i + 1}`} style={{ offsetPath: `path("${d}")` }} />
          </g>
        )
      })}
      <Panel x={26} y={26} w={254} h={288} />
      <circle cx="56" cy="58" r="16" fill={ACCENT} />
      <path d="M56 48c1.500 7 3 8.500 10 10-7 1.500-8.500 3-10 10-1.500-7-3-8.500-10-10 7-1.500 8.500-3 10-10z" fill={WHITE} />
      <Text x={82} y={56} bold>AI assistant</Text>
      <Text x={82} y={74} size={13} fill={GREEN}>Online</Text>
      <path d="M26 90H280" stroke={EDGE} />
      <g className="lp-a">
        <path d="M118 106h128a16 16 0 0 1 16 16v24H118a16 16 0 0 1-16-16v-8a16 16 0 0 1 16-16z" fill={ACCENT} />
        <Text x={182} y={131} fill={WHITE} textAnchor="middle">Is my order ready?</Text>
      </g>
      <g className="lp-typing">
        <rect x="44" y="164" width="66" height="36" rx="16" fill={SOFT} />
        {[0, 1, 2].map((i) => <circle key={i} cx={62 + i * 15} cy="182" r="4" fill={MUTED} />)}
      </g>
      <g className="lp-c">
        <path d="M60 162h134a16 16 0 0 1 16 16v26a16 16 0 0 1-16 16H44v-42a16 16 0 0 1 16-16z" fill={SOFT} />
        <Text x={60} y={186}>Yes! It ships today.</Text>
        <Text x={60} y={206} size={13} fill={MUTED}>Answered in seconds</Text>
      </g>
      <g className="lp-e">
        <path d="M168 238h78a16 16 0 0 1 16 16v24h-94a16 16 0 0 1-16-16v-8a16 16 0 0 1 16-16z" fill={ACCENT} />
        <Text x={207} y={263} fill={WHITE} textAnchor="middle">Thank you!</Text>
      </g>
      {rows.map((label, i) => (
        <g key={label}>
          <Panel x={352} y={30 + i * 75} w={184} h={56} r={14} />
          <Text x={370} y={63 + i * 75} bold>{label}</Text>
          <rect x="484" y={47 + i * 75} width="38" height="22" rx="11" fill="#cfd6e4" />
          <rect x="484" y={47 + i * 75} width="38" height="22" rx="11" fill={GREEN} className={`lp-on lp-on-${i + 1}`} />
          <circle cx="511" cy={58 + i * 75} r="8" fill={WHITE} className={`lp-knob lp-knob-${i + 1}`} />
        </g>
      ))}
    </>
  )
}

const loops = { store: Store, booking: Booking, business: Business, connect: Connect }

// A short looping story for each kind of product. Timed in CSS (.loop in index.css), it plays only on screen,
// and shows its finished state with reduced motion.
export default function BuildLoop({ name }) {
  const { config, mode } = usePortfolio()
  const ref = usePlayInView()
  const Loop = loops[name] ?? Store
  return (
    <svg ref={ref} viewBox="0 0 560 340" aria-hidden="true" className="loop block size-full" style={{ '--thread': config.theme[mode].light.accent }}>
      <Loop />
    </svg>
  )
}
