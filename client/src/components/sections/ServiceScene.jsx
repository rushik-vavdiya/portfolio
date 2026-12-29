import BuildScene, { sceneNames } from './BuildScene.jsx'
import { at, LIGHT, LINE, PAPER, THREAD, Thread, Tick } from './sceneParts.jsx'

const DEEP = 'var(--deep)'
const pop = (d) => ({ className: 's-pop', ...at(d) })
const rise = (d) => ({ className: 's-rise', ...at(d) })
const fade = (d) => ({ className: 's-fade', ...at(d) })
const wipe = (d, t = 0.6) => ({ className: 's-wipe', ...at(d, { '--t': `${t}s` }) })
const Bar = ({ x, y, w, h = 10, fill = LINE, ...rest }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} {...rest} />
// Keeps an animated part in place while its own transform moves.
const At = ({ x, y, children }) => <g transform={`translate(${x} ${y})`}>{children}</g>

// The tired page is wiped away by the new one.
function Redesign() {
  return (
    <>
      <g {...rise(0)}>
        <rect x="90" y="52" width="540" height="346" rx="16" fill="#cfd0cc" />
        {[0, 1, 2, 3, 4, 5].map((i) => <Bar key={i} x={112 + i * 84} y="74" w="66" h="8" fill="#a9aba6" />)}
        <rect x="112" y="102" width="150" height="272" fill="#b9bbb6" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Bar key={i} x="284" y={108 + i * 26} w={[320, 280, 310, 240, 300, 260, 316, 180][i]} h="7" fill="#aeb0ab" />)}
        <rect x="284" y="330" width="60" height="18" fill="#9b9d98" />
      </g>
      <g {...wipe(0.9, 1.6)}>
        <rect x="90" y="52" width="540" height="346" rx="16" fill={PAPER} />
        <circle cx="122" cy="82" r="10" fill={THREAD} />
        {[0, 1, 2].map((i) => <Bar key={i} x={470 + i * 48} y="78" w="34" h="8" />)}
        <Bar x="122" y="140" w="210" h="24" fill={DEEP} /><Bar x="122" y="176" w="150" h="24" fill={DEEP} />
        <Bar x="122" y="220" w="180" /><rect x="122" y="250" width="110" height="38" rx="19" fill={THREAD} />
        <rect x="372" y="116" width="230" height="190" rx="14" fill={LIGHT} />
        <path d="M420 306c0-90 34-126 67-126s67 36 67 126z" fill={THREAD} /><circle cx="487" cy="158" r="26" fill={PAPER} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={122 + i * 122} y="326" width="108" height="50" rx="8" fill="#fff" stroke={LINE} />)}
      </g>
      <Tick x={628} y={58} delay={2.6} />
    </>
  )
}

// Lines of code are written, and a new block appears in the page beside them.
function Code() {
  const lines = [[0, 120, LIGHT], [22, 160, '#fff'], [22, 96, '#fff'], [44, 130, LIGHT], [44, 90, '#fff'], [22, 60, '#fff'], [0, 80, LIGHT]]
  return (
    <>
      <g {...rise(0)}>
        <rect x="56" y="70" width="306" height="312" rx="16" fill="#1d2120" stroke="#ffffff33" />
        {[0, 1, 2].map((i) => <circle key={i} cx={82 + i * 18} cy="96" r="5" fill="#ffffff55" />)}
      </g>
      {lines.map(([x, w, fill], i) => <Bar key={i} x={84 + x} y={130 + i * 32} w={w} h="12" fill={fill} opacity={fill === '#fff' ? 0.6 : 1} {...wipe(0.4 + i * 0.22, 0.35)} />)}
      <g {...rise(0.2)}><rect x="402" y="50" width="262" height="352" rx="16" fill={PAPER} /><Bar x="426" y="74" w="70" fill={DEEP} /><rect x="426" y="102" width="214" height="86" rx="10" fill={LINE} /></g>
      <At x={426} y={206}><g {...pop(1.9)}>
        <rect width="214" height="98" rx="12" fill={THREAD} />
        <Bar x="18" y="22" w="96" fill="#fff" /><Bar x="18" y="42" w="66" fill="#ffffff99" /><rect x="18" y="62" width="62" height="20" rx="10" fill={LIGHT} />
        <circle cx="166" cy="49" r="28" fill="#ffffff2e" /><path d="M154 49h24M166 37v24" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g></At>
      {[0, 1].map((i) => <rect key={i} x={426 + i * 111} y="322" width="103" height="56" rx="10" fill="#fff" stroke={LINE} {...fade(0.5)} />)}
      <Thread d="M300 230C350 180 370 290 426 255" delay={1.5} time={0.6} color={LIGHT} />
      <Tick x={644} y={208} r={20} delay={2.5} />
    </>
  )
}

// A cart adds up, a card pays, and only then the order exists.
function Checkout() {
  return (
    <>
      <g {...rise(0)}><rect x="70" y="58" width="300" height="334" rx="16" fill={PAPER} /><Bar x="96" y="84" w="90" h="14" fill={DEEP} /></g>
      {[0, 1, 2].map((i) => (
        <At key={i} x={94} y={116 + i * 66}><g {...rise(0.3 + i * 0.16)}>
          <rect width="252" height="54" rx="10" fill="#fff" stroke={LINE} /><rect x="9" y="9" width="36" height="36" rx="7" fill={[THREAD, LIGHT, DEEP][i]} />
          <Bar x="58" y="15" w={[92, 74, 104][i]} h="8" fill="#9aa09c" /><Bar x="58" y="31" w="44" h="7" /><Bar x="198" y="22" w="40" fill={DEEP} />
        </g></At>
      ))}
      <path d="M94 326H346" stroke={LINE} strokeWidth="2" strokeDasharray="6 6" {...fade(0.9)} />
      <Bar x="94" y="346" w="60" h="12" fill="#9aa09c" {...fade(0.9)} /><Bar x="256" y="342" w="90" h="20" fill={THREAD} {...wipe(1.1)} />
      <At x={412} y={96}><g {...pop(1.2)}>
        <rect width="236" height="146" rx="16" fill={LIGHT} /><rect y="28" width="236" height="26" fill={DEEP} />
        <rect x="22" y="76" width="38" height="28" rx="6" fill={PAPER} />{[0, 1, 2, 3].map((i) => <Bar key={i} x={22 + i * 50} y="120" w="38" h="8" fill={DEEP} opacity="0.55" />)}
      </g></At>
      <Thread d="M530 242C530 290 470 286 500 330" delay={1.8} time={0.6} color={LIGHT} />
      <At x={420} y={318}><g {...rise(2.2)}><rect width="228" height="70" rx="14" fill={PAPER} /><Bar x="78" y="22" w="104" fill={DEEP} /><Bar x="78" y="42" w="70" h="8" /></g></At>
      <Tick x={460} y={353} r={22} delay={2.6} fill={THREAD} stroke="#fff" />
    </>
  )
}

// Separate stalls are sewn to one storefront.
function Market() {
  const stalls = [[116, 96], [116, 316], [604, 96], [604, 316]]
  const paths = ['M170 110C230 120 230 180 276 196', 'M170 326C230 316 230 270 276 256', 'M550 110C490 120 490 180 444 196', 'M550 326C490 316 490 270 444 256']
  return (
    <>
      {paths.map((d, i) => <Thread key={d} d={d} delay={0.9 + i * 0.18} time={0.7} color={LIGHT} />)}
      {stalls.map(([x, y], i) => (
        <At key={i} x={x} y={y}><g {...pop(0.2 + i * 0.16)}>
          <rect x="-56" y="-20" width="112" height="78" rx="8" fill={PAPER} />
          {[0, 1, 2, 3].map((n) => <path key={n} d={`M${-62 + n * 31} -46h31v26a15.500 13 0 0 1-31 0z`} fill={n % 2 ? PAPER : i % 2 ? LIGHT : THREAD} stroke={LINE} strokeWidth="0.75" />)}
          {[0, 1, 2].map((n) => <rect key={n} x={-44 + n * 32} y="12" width="24" height="30" rx="5" fill={[DEEP, LIGHT, THREAD][(n + i) % 3]} />)}
        </g></At>
      ))}
      <At x={360} y={225}><g {...pop(1.5)}>
        <rect x="-88" y="-108" width="176" height="216" rx="18" fill={PAPER} /><Bar x="-64" y="-84" w="60" fill={DEEP} />
        <circle cx="58" cy="-79" r="9" fill={THREAD} />
      </g></At>
      {[0, 1, 2, 3].map((i) => <At key={i} x={298 + (i % 2) * 66} y={168 + Math.floor(i / 2) * 76}><g {...pop(1.9 + i * 0.16)}><rect width="58" height="66" rx="9" fill={[THREAD, LIGHT, DEEP, THREAD][i]} /><Bar x="10" y="48" w="30" h="7" fill="#ffffffb0" /></g></At>)}
      <Tick x={446} y={122} delay={2.8} />
    </>
  )
}

// Interface, API and data drop into place, joined by one signal.
function Stack() {
  const plate = 'M0 -62L176 0L0 62L-176 0z'
  return (
    <>
      {[2, 1, 0].map((i) => (
        <At key={i} x={300} y={126 + i * 98}><g className="s-drop" {...at(0.2 + (2 - i) * 0.35)}>
          <path d="M-176 0L0 62L176 0V20L0 82L-176 20z" fill="#000" opacity="0.35" /><path d={plate} fill={[PAPER, LIGHT, THREAD][i]} />
          {i === 0 && <><path d="M-96 0L0 -34L40 -20L-56 14z" fill={THREAD} /><path d="M-36 22L60 -12M-16 30L80 -4" stroke={LINE} strokeWidth="7" strokeLinecap="round" /></>}
          {i === 1 && <path d="M-34 -14L-62 0L-34 14M34 -14L62 0L34 14M10 -20L-10 20" fill="none" stroke={DEEP} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />}
          {i === 2 && [0, 1, 2].map((n) => <ellipse key={n} cy={14 - n * 14} rx="50" ry="16" fill={n === 2 ? PAPER : LIGHT} stroke={DEEP} strokeWidth="3" />)}
        </g></At>
      ))}
      {[0, 1, 2].map((i) => <At key={i} x={520} y={104 + i * 98}><g {...rise(1.3 + i * 0.18)}><rect width="146" height="46" rx="23" fill="#ffffff1c" /><circle cx="24" cy="23" r="8" fill={LIGHT} /><Bar x="44" y="18" w={[74, 54, 82][i]} fill={PAPER} /></g></At>)}
      {[0, 1, 2].map((i) => <path key={i} d={`M476 ${127 + i * 98}H514`} stroke={LIGHT} strokeWidth="3" strokeDasharray="7 5" {...fade(1.3 + i * 0.18)} />)}
      <circle r="8" fill={PAPER} stroke={DEEP} strokeWidth="3" className="s-signal" style={{ '--d': '2.1s', offsetPath: 'path("M300 100V340")' }} />
      <Tick x={300} y={64} delay={2.9} />
    </>
  )
}

// A site arranges itself on a wide screen and a phone at the same time.
function Website() {
  return (
    <>
      <g {...rise(0)}><rect x="60" y="54" width="480" height="312" rx="16" fill={PAPER} /><path d="M60 92H540" stroke={LINE} strokeWidth="2" />{[0, 1, 2].map((i) => <circle key={i} cx={84 + i * 18} cy="73" r="5" fill={LINE} />)}</g>
      <rect x="84" y="112" width="432" height="132" rx="12" fill={THREAD} {...wipe(0.4, 0.8)} />
      <Bar x="108" y="142" w="170" h="18" fill="#fff" {...wipe(1)} /><Bar x="108" y="170" w="120" h="18" fill="#fff" {...wipe(1.15)} />
      <At x={108} y={204}><rect width="82" height="24" rx="12" fill={LIGHT} {...pop(1.4)} /></At>
      <circle cx="430" cy="178" r="42" fill={LIGHT} {...fade(1.1)} />
      {[0, 1, 2].map((i) => <At key={i} x={84 + i * 148} y={262}><g {...rise(1 + i * 0.14)}><rect width="136" height="82" rx="10" fill="#fff" stroke={LINE} /><circle cx="24" cy="26" r="10" fill={[THREAD, LIGHT, DEEP][i]} /><Bar x="14" y="48" w="86" h="8" fill="#9aa09c" /><Bar x="14" y="62" w="60" h="7" /></g></At>)}
      <At x={510} y={142}><g className="s-drop" {...at(1.5)}>
        <rect width="150" height="264" rx="24" fill={DEEP} stroke={PAPER} strokeWidth="6" /><rect x="14" y="26" width="122" height="84" rx="10" fill={THREAD} />
        <Bar x="26" y="50" w="72" fill="#fff" /><Bar x="26" y="68" w="48" fill="#fff" /><circle cx="110" cy="84" r="14" fill={LIGHT} />
        {[0, 1].map((i) => <rect key={i} x="14" y={120 + i * 58} width="122" height="50" rx="10" fill={PAPER} />)}
      </g></At>
      <Tick x={536} y={60} delay={2.5} />
    </>
  )
}

// A share fills in, rows are sorted and a switch turns on.
function Reports() {
  return (
    <>
      <g {...rise(0)}><rect x="60" y="60" width="256" height="330" rx="16" fill={PAPER} /><Bar x="86" y="86" w="96" h="12" fill={DEEP} /></g>
      <circle cx="188" cy="210" r="72" fill="none" stroke={LINE} strokeWidth="26" {...fade(0.3)} />
      <g transform="rotate(-90 188 210)"><circle cx="188" cy="210" r="72" fill="none" stroke={THREAD} strokeWidth="26" pathLength="1" strokeDasharray="0.64 1" {...wipe(0.6, 1)} /><circle cx="188" cy="210" r="72" fill="none" stroke={LIGHT} strokeWidth="26" pathLength="1" strokeDasharray="0.2 1" strokeDashoffset="-0.66" {...fade(1.4)} /></g>
      {[0, 1].map((i) => <g key={i} {...fade(1.2 + i * 0.2)}><circle cx="98" cy={328 + i * 26} r="7" fill={i ? LIGHT : THREAD} /><Bar x="116" y={323 + i * 26} w={i ? 70 : 104} fill="#9aa09c" /></g>)}
      <g {...rise(0.2)}><rect x="340" y="60" width="320" height="330" rx="16" fill={PAPER} /><rect x="364" y="82" width="170" height="30" rx="15" fill="#fff" stroke={LINE} strokeWidth="2" /><circle cx="382" cy="97" r="6" fill="none" stroke="#9aa09c" strokeWidth="3" /></g>
      {[0, 1, 2, 3, 4].map((i) => (
        <At key={i} x={364} y={130 + i * 49}><g {...rise(0.7 + i * 0.14)}>
          <rect width="272" height="40" rx="9" fill={i === 1 ? THREAD : '#fff'} stroke={LINE} strokeWidth="1.500" /><circle cx="22" cy="20" r="9" fill={i === 1 ? '#fff' : LINE} />
          <Bar x="42" y="16" w={[88, 104, 70, 96, 80][i]} h="8" fill={i === 1 ? '#fff' : '#9aa09c'} /><rect x="222" y="11" width="36" height="18" rx="9" fill={i % 2 ? LIGHT : LINE} /><circle cx={i % 2 ? 249 : 231} cy="20" r="7" fill="#fff" />
        </g></At>
      ))}
      <Tick x={648} y={66} delay={2.2} />
    </>
  )
}

// A question, a thinking pause, and an answer with something useful in it.
function Chat() {
  return (
    <>
      <g {...rise(0)}><rect x="190" y="40" width="380" height="372" rx="22" fill={PAPER} /><path d="M190 100V62a22 22 0 0 1 22-22h336a22 22 0 0 1 22 22v38z" fill={THREAD} /></g>
      <At x={230} y={70}><g {...pop(0.4)}><circle r="20" fill="#fff" /><rect x="-11" y="-8" width="22" height="17" rx="6" fill={THREAD} /><circle cx="-4" r="2.500" fill="#fff" /><circle cx="4" r="2.500" fill="#fff" /><path d="M0 -8v-6" stroke={THREAD} strokeWidth="3" /></g></At>
      <Bar x="264" y="58" w="92" fill="#fff" {...fade(0.5)} /><Bar x="264" y="76" w="56" h="7" fill="#ffffff99" {...fade(0.5)} />
      <At x={356} y={122}><g {...pop(0.8)}><path d="M16 0H174a16 16 0 0 1 16 16V52H16A16 16 0 0 1 0 36V16A16 16 0 0 1 16 0z" fill={DEEP} /><Bar x="20" y="15" w="136" h="8" fill="#fff" /><Bar x="20" y="31" w="88" h="8" fill="#ffffffa0" /></g></At>
      <At x={214} y={192}><g {...pop(1.4)}><path d="M0 0H190a16 16 0 0 1 16 16V100a16 16 0 0 1-16 16H16A16 16 0 0 1 0 100z" fill="#fff" stroke={LINE} strokeWidth="1.500" /></g></At>
      {[0, 1].map((i) => <Bar key={i} x="234" y={210 + i * 17} w={i ? 110 : 162} h="8" fill="#9aa09c" {...wipe(1.8 + i * 0.25, 0.4)} />)}
      <rect x="234" y="250" width="166" height="42" rx="9" fill={LIGHT} {...wipe(2.2, 0.5)} />
      <At x={420} y={326}><g {...pop(2.7)}><rect width="126" height="36" rx="18" fill={THREAD} /><Bar x="22" y="14" w="82" h="8" fill="#fff" /></g></At>
      <rect x="214" y="374" width="332" height="22" rx="11" fill="#fff" stroke={LINE} {...fade(0.4)} />
      <Thread d="M190 226C120 220 130 140 84 150" delay={2} time={0.6} color={LIGHT} />
      <At x={84} y={150}><g {...pop(2.4)}><path d="M0 -30L8 -8L30 0L8 8L0 30L-8 8L-30 0L-8 -8z" fill={LIGHT} /></g></At>
      <Tick x={620} y={260} delay={3} />
    </>
  )
}

// One phone changes something, and every other screen follows.
function Live() {
  return (
    <>
      <At x={84} y={92}><g {...rise(0)}><rect width="146" height="270" rx="24" fill={DEEP} stroke={PAPER} strokeWidth="6" />{[0, 1, 2, 3].map((i) => <rect key={i} x="16" y={28 + i * 54} width="114" height="44" rx="10" fill={PAPER} />)}</g></At>
      <g {...rise(0.15)}><rect x="374" y="68" width="286" height="196" rx="16" fill={PAPER} /><path d="M490 264h54l10 42h-74z" fill={LINE} /><rect x="452" y="302" width="130" height="12" rx="6" fill={PAPER} /></g>
      {[0, 1, 2].map((i) => <rect key={i} x="394" y={90 + i * 54} width="246" height="42" rx="10" fill="#fff" stroke={LINE} strokeWidth="1.500" {...fade(0.4)} />)}
      <At x={100} y={174}><rect width="114" height="44" rx="10" fill={LIGHT} {...pop(1)} /></At>
      {[0, 1, 2].map((i) => <path key={i} d={`M${254 + i * 26} ${166 - i * 12}a${46 + i * 14} ${46 + i * 14} 0 0 1 0 ${60 + i * 24}`} fill="none" stroke={LIGHT} strokeWidth="6" strokeLinecap="round" {...pop(1.3 + i * 0.16)} />)}
      <At x={394} y={144}><rect width="246" height="42" rx="10" fill={LIGHT} {...pop(1.9)} /></At>
      <Bar x="414" y="160" w="112" fill={DEEP} {...wipe(2.1, 0.4)} />
      <At x={622} y={350}><g {...pop(2.2)}><g className="s-bump" {...at(2.5)}><circle r="42" fill={PAPER} /><path d="M-18 12c6-6 4-14 5-22a13 13 0 0 1 26 0c1 8-1 16 5 22z" fill={THREAD} /><circle cy="19" r="5" fill={THREAD} /></g></g></At>
      <circle cx="650" cy="320" r="13" fill={LIGHT} {...fade(2.6)} />
      <Tick x={230} y={96} r={22} delay={2.7} />
    </>
  )
}

// The needle swings up while the page gets shorter to load.
function Speed() {
  const arc = (from, to, r = 130) => {
    const p = (a) => `${(300 + r * Math.cos(a)).toFixed(1)} ${(270 + r * Math.sin(a)).toFixed(1)}`
    return `M${p(from * Math.PI)}A${r} ${r} 0 0 1 ${p(to * Math.PI)}`
  }
  return (
    <>
      <circle cx="300" cy="250" r="184" fill={PAPER} {...pop(0)} />
      {[[1, 1.32, LINE], [1.36, 1.64, LIGHT], [1.68, 2, THREAD]].map(([a, b, color], i) => <path key={i} d={arc(a, b)} fill="none" stroke={color} strokeWidth="26" strokeLinecap="round" {...fade(0.3 + i * 0.2)} />)}
      <At x={300} y={270}><g className="s-turn" {...at(0.8)}><path d="M-8 4L92 -52L8 10z" fill={DEEP} stroke={DEEP} strokeWidth="6" strokeLinejoin="round" /></g><circle r="17" fill={DEEP} /><circle r="6" fill={LIGHT} /></At>
      <Bar x="250" y="330" w="100" h="16" fill={THREAD} {...wipe(1.9)} /><Bar x="270" y="356" w="60" h="9" {...fade(2)} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Bar x="512" y={128 + i * 54} w="150" h="22" fill="#ffffff22" {...fade(0.4 + i * 0.1)} />
          <Bar x="512" y={128 + i * 54} w={[46, 70, 34, 58][i]} h="22" fill={i % 2 ? PAPER : LIGHT} {...wipe(1 + i * 0.2, 0.4)} />
        </g>
      ))}
      <Tick x={430} y={118} delay={2.5} />
    </>
  )
}

// A steady pulse, a guarded page and a week of small checks.
function Care() {
  return (
    <>
      <g {...rise(0)}><rect x="60" y="60" width="380" height="214" rx="16" fill={PAPER} /><Bar x="84" y="84" w="80" h="12" fill={DEEP} /><circle cx="414" cy="90" r="8" fill={LIGHT} /></g>
      {[0, 1, 2].map((i) => <path key={i} d={`M84 ${136 + i * 40}H416`} stroke={LINE} strokeWidth="1.500" {...fade(0.3)} />)}
      <path d="M84 184H156L176 148L200 224L226 124L250 200L266 184H416" pathLength="1" fill="none" stroke={THREAD} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="s-draw" {...at(0.5, { '--t': '1.5s' })} />
      <At x={552} y={206}><g {...pop(1.2)}><path d="M0 -120L96 -86V-8C96 54 54 92 0 116C-54 92 -96 54 -96 -8V-86z" fill={PAPER} /><path d="M0 -96L74 -70V-8C74 40 42 70 0 90C-42 70 -74 40 -74 -8V-70z" fill="none" stroke={THREAD} strokeWidth="4" strokeDasharray="12 8" /></g></At>
      <Tick x={552} y={204} r={42} delay={1.8} fill={THREAD} stroke="#fff" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <At key={i} x={60 + i * 55} y={298}><g {...pop(1.6 + i * 0.12)}><rect width="47" height="86" rx="12" fill="#ffffff1f" /><Bar x="12" y="16" w="23" h="7" fill="#ffffff88" /><circle cx="23.500" cy="54" r="13" fill={i === 6 ? PAPER : LIGHT} />{i < 6 && <path d="M17.500 54.500l4 4 8-9" fill="none" stroke="var(--on-accent)" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />}</g></At>
      ))}
    </>
  )
}

const drawings = { redesign: Redesign, code: Code, checkout: Checkout, market: Market, stack: Stack, website: Website, reports: Reports, chat: Chat, live: Live, speed: Speed, care: Care }

// The drawing of one service. Items without a known one take the next in order.
export default function ServiceScene({ name, index = 0, ...props }) {
  const known = drawings[name] || sceneNames.includes(name) ? name : sceneNames[index % sceneNames.length]
  return <BuildScene name={known} drawing={drawings[known]} {...props} />
}
