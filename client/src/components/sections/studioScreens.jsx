import { ArrowRight, Bell, Boxes, CalendarDays, Check, CreditCard, FileText, LayoutDashboard, MessageCircle, Package, Search, Send, ShoppingBag, Sparkles, Star, Truck, Users } from 'lucide-react'

// Example products for the hero devices. Every business and figure here is invented.
// Sizes are in cqw, so each page scales with its device like a picture.
// `.sv` parts rise in one after another when a screen takes its turn.
const Img = ({ name, className }) => <img src={`/hero/${name}.webp`} alt="" decoding="async" className={`object-cover ${className}`} />
const step = (n) => ({ '--n': n })
const line = 'border-[#e3e7ee]'
const muted = 'text-[#667085]'

const ROOMS = [['forest', 'Forest cabin'], ['night', 'Aurora suite'], ['sunrise', 'Ridge lodge']]
const Website = () => (
  <div className="relative h-full text-white">
    <Img name="lake" className="absolute inset-0 size-full" />
    <div className="absolute inset-0 bg-gradient-to-b from-[#0b1426]/60 via-[#0b1426]/15 to-[#0b1426]/60" />
    <div className="relative flex items-center justify-between px-[5cqw] pt-[2.4cqw] text-[1.6cqw] font-medium">
      <span className="font-display text-[2.6cqw]">Evermist</span>
      <span className="flex items-center gap-[3cqw]"><span>Rooms</span><span>Dining</span><span>Journal</span><span className="rounded-full bg-white px-[2cqw] py-[0.8cqw] font-semibold text-[#16202e]">Contact us</span></span>
    </div>
    <div className="sv relative mt-[6.5cqw] text-center" style={step(1)}>
      <p className="font-display text-[6.4cqw] leading-[1.05] tracking-tight">Wake up by the lake</p>
      <p className="mt-[1.2cqw] text-[1.9cqw]">Quiet cabins, warm fires and nothing on the calendar.</p>
    </div>
    <div className="absolute inset-x-[5cqw] bottom-[3cqw] grid grid-cols-3 gap-[2cqw] text-[#16202e]">
      {ROOMS.map(([name, title], i) => (
        <div key={name} className="sv overflow-hidden rounded-[1.2cqw] bg-white" style={step(i + 2)}>
          <Img name={name} className="h-[14cqw] w-full" />
          <p className="flex items-center justify-between px-[1.5cqw] py-[1.2cqw] text-[1.6cqw] font-semibold">{title}<ArrowRight className="size-[1.7cqw] text-[#a8642f]" /></p>
        </div>
      ))}
    </div>
  </div>
)
const WebsitePhone = () => (
  <div className="relative h-full text-white">
    <Img name="lake" className="absolute inset-0 size-full object-[62%_50%]" />
    <div className="absolute inset-0 bg-gradient-to-b from-[#0b1426]/50 to-[#0b1426]/60" />
    <div className="relative px-[8cqw] pt-[22cqw]">
      <p className="font-display text-[9cqw]">Evermist</p>
      <p className="sv mt-[26cqw] font-display text-[17cqw] leading-none tracking-tight" style={step(1)}>Wake up by the lake</p>
      <span className="sv mt-[10cqw] block rounded-full bg-[#a8642f] py-[5cqw] text-center text-[7.500cqw] font-semibold" style={step(2)}>See the rooms</span>
    </div>
  </div>
)

const GOODS = [['vase', 'Terra vase', '₹1,850'], ['mug', 'Moss mug', '₹650'], ['bowl', 'Cloud bowl', '₹1,200'], ['lamp', 'Dusk lamp', '₹3,400']]
const Store = () => (
  <div className="h-full bg-[#fbf9f6] text-[#29231d]">
    <div className={`flex items-center justify-between border-b px-[4cqw] py-[1.8cqw] text-[1.6cqw] font-medium ${line}`}>
      <span className="font-display text-[2.8cqw]">Kiln &amp; Clay</span>
      <span className="flex gap-[3cqw]"><span>New in</span><span>Tableware</span><span>Lighting</span><span>Gifts</span></span>
      <span className="flex items-center gap-[2cqw]"><Search className="size-[2cqw]" /><span className="relative"><ShoppingBag className="size-[2.2cqw]" /><span className="absolute -right-[1cqw] -top-[1cqw] flex size-[1.8cqw] items-center justify-center rounded-full bg-[#a34f2b] text-[1.1cqw] font-bold text-white">2</span></span></span>
    </div>
    <div className="px-[4cqw] pt-[2.4cqw]">
      <div className="sv flex items-end justify-between" style={step(1)}><p className="font-display text-[4cqw] leading-none">Made by hand, for every day</p><p className={`text-[1.5cqw] ${muted}`}>24 products</p></div>
      <div className="mt-[2.4cqw] grid grid-cols-4 gap-[1.8cqw]">
        {GOODS.map(([name, title, price], i) => (
          <div key={name} className="sv" style={step(i + 2)}>
            <Img name={name} className="h-[25cqw] w-full rounded-[1cqw]" />
            <p className="mt-[1cqw] flex justify-between text-[1.6cqw] font-semibold"><span>{title}</span><span>{price}</span></p>
            <p className="mt-[0.4cqw] flex gap-[0.2cqw] text-[#c98a2b]">{[0, 1, 2, 3, 4].map((n) => <Star key={n} className="size-[1.3cqw] fill-current" />)}</p>
            <span className="mt-[0.9cqw] block rounded-full bg-[#29231d] py-[0.9cqw] text-center text-[1.4cqw] font-semibold text-white">Add to cart</span>
          </div>
        ))}
      </div>
    </div>
  </div>
)
const StorePhone = () => (
  <div className="flex h-full flex-col bg-[#fbf9f6] px-[7cqw] pb-[10cqw] pt-[20cqw] text-[#29231d]">
    <p className="font-display text-[10cqw]">Your cart</p>
    {GOODS.slice(0, 3).map(([name, title, price], i) => (
      <div key={name} className="sv mt-[6cqw] flex items-center gap-[5cqw]" style={step(i + 1)}>
        <Img name={name} className="size-[25cqw] rounded-[4cqw]" />
        <p className="text-[6.500cqw] font-semibold leading-snug">{title}<span className={`block font-normal ${muted}`}>{price}</span></p>
      </div>
    ))}
    <div className="mt-auto">
      <p className="flex justify-between text-[7cqw] font-semibold"><span>Total</span><span>₹3,700</span></p>
      <span className="mt-[5cqw] block rounded-full bg-[#a34f2b] py-[5cqw] text-center text-[7cqw] font-semibold text-white">Pay securely</span>
    </div>
  </div>
)

const TIMES = ['9:30', '10:15', '11:00', '12:30', '2:00', '3:15']
const Booking = () => (
  <div className="h-full bg-[#f3f7f6] text-[#17302c]">
    <div className="flex items-center justify-between bg-white px-[4cqw] py-[1.8cqw] text-[1.6cqw] font-medium"><span className="text-[2.2cqw] font-bold text-[#0f766e]">Bloom Dental</span><span className="flex gap-[3cqw]"><span>Treatments</span><span>Dentists</span><span>My bookings</span></span></div>
    <div className="grid grid-cols-[1.25fr_1fr] gap-[2.4cqw] p-[3.2cqw]">
      <div className={`sv rounded-[1.4cqw] border bg-white p-[2.2cqw] ${line}`} style={step(1)}>
        <p className="flex items-center justify-between text-[2cqw] font-semibold">March <CalendarDays className="size-[2.2cqw] text-[#0f766e]" /></p>
        <div className="mt-[1.4cqw] grid grid-cols-7 text-center text-[1.6cqw]">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className={`pb-[0.8cqw] ${muted}`}>{d}</span>)}
          {Array.from({ length: 31 }, (_, i) => <span key={i} className={`mx-auto flex size-[4.8cqw] items-center justify-center rounded-full ${i === 11 ? 'bg-[#0f766e] font-bold text-white' : i % 7 > 4 ? 'text-[#a3adbb]' : ''}`}>{i + 1}</span>)}
        </div>
      </div>
      <div className="flex flex-col gap-[2cqw]">
        <div className={`sv rounded-[1.4cqw] border bg-white p-[2.2cqw] ${line}`} style={step(2)}>
          <p className="text-[1.8cqw] font-semibold">Choose a time</p>
          <div className="mt-[1.4cqw] grid grid-cols-3 gap-[1cqw] text-center text-[1.6cqw]">{TIMES.map((t, i) => <span key={t} className={`rounded-[0.8cqw] border py-[1cqw] ${i === 2 ? 'border-[#0f766e] bg-[#e2f3f0] font-bold text-[#0f766e]' : line}`}>{t}</span>)}</div>
        </div>
        <div className={`sv rounded-[1.4cqw] border bg-white p-[2.2cqw] text-[1.6cqw] ${line}`} style={step(3)}>
          <p className="text-[1.8cqw] font-semibold">Your visit</p>
          {[['Treatment', 'Check-up and clean'], ['When', '12 March, 11:00'], ['Price', '₹1,200']].map(([k, v]) => <p key={k} className="mt-[1cqw] flex justify-between"><span className={muted}>{k}</span><span className="font-semibold">{v}</span></p>)}
          <span className="mt-[1.8cqw] block rounded-[0.9cqw] bg-[#0f766e] py-[1.2cqw] text-center font-semibold text-white">Confirm booking</span>
        </div>
      </div>
    </div>
  </div>
)
const BookingPhone = () => (
  <div className="flex h-full flex-col bg-[#f3f7f6] px-[7cqw] pb-[10cqw] pt-[34cqw] text-center text-[#17302c]">
    <span className="sv mx-auto flex size-[32cqw] items-center justify-center rounded-full bg-[#0f766e] text-white" style={step(1)}><Check className="size-[17cqw]" strokeWidth={2.5} /></span>
    <p className="sv mt-[8cqw] text-[10cqw] font-bold leading-tight" style={step(2)}>You are booked</p>
    <p className={`sv mt-[3cqw] text-[6.500cqw] ${muted}`} style={step(2)}>12 March, 11:00</p>
    <div className={`sv mt-[10cqw] rounded-[6cqw] border bg-white p-[6cqw] text-left text-[6.200cqw] ${line}`} style={step(3)}><p className="font-semibold">Check-up and clean</p><p className={`mt-[2cqw] ${muted}`}>We will remind you the day before.</p></div>
    <span className="mt-auto rounded-full border border-[#0f766e] py-[4.500cqw] text-[6.800cqw] font-semibold text-[#0f766e]">Add to calendar</span>
  </div>
)

const SALES = 'M0 74C20 70 34 52 56 56S92 66 112 46 150 30 170 36 206 26 224 14 250 14 260 8'
const ORDERS = [['#1048', 'Meera Textiles', '₹42,500', 'Packing'], ['#1047', 'Nova Interiors', '₹18,900', 'Sent'], ['#1046', 'Sunrise Foods', '₹27,300', 'Sent']]
const Business = () => (
  <div className="flex h-full bg-[#f5f7fb] text-[#182033]">
    <div className="flex w-[17cqw] shrink-0 flex-col gap-[0.6cqw] bg-[#131c33] p-[1.6cqw] text-[1.5cqw] text-white/70">
      <p className="mb-[1.6cqw] px-[0.8cqw] text-[2cqw] font-bold text-white">Ledgerly</p>
      {[[LayoutDashboard, 'Overview'], [Package, 'Orders'], [Boxes, 'Stock'], [FileText, 'Invoices'], [Users, 'Staff']].map(([Icon, label], i) => <span key={label} className={`flex items-center gap-[1cqw] rounded-[0.8cqw] p-[1cqw] ${i ? '' : 'bg-white/15 text-white'}`}><Icon className="size-[1.8cqw]" />{label}</span>)}
    </div>
    <div className="min-w-0 flex-1 p-[2.6cqw]">
      <p className="flex items-center justify-between text-[2.4cqw] font-bold">Good morning <Bell className="size-[2cqw]" /></p>
      <div className="mt-[1.8cqw] grid grid-cols-3 gap-[1.6cqw]">
        {[['Sales this month', '₹4,82,000', '+12%'], ['Open orders', '36', '8 due today'], ['Low stock', '5 items', 'Reorder']].map(([k, v, n], i) => <div key={k} className={`sv rounded-[1.2cqw] border bg-white p-[1.6cqw] ${line}`} style={step(i + 1)}><p className={`text-[1.4cqw] ${muted}`}>{k}</p><p className="mt-[0.4cqw] text-[2.5cqw] font-bold">{v}</p><p className={`text-[1.3cqw] font-semibold ${i === 2 ? 'text-[#b45309]' : 'text-[#15803d]'}`}>{n}</p></div>)}
      </div>
      <div className={`sv mt-[1.6cqw] rounded-[1.2cqw] border bg-white p-[1.6cqw] ${line}`} style={step(4)}>
        <p className="text-[1.6cqw] font-semibold">Sales</p>
        <svg viewBox="0 0 260 80" preserveAspectRatio="none" className="mt-[0.6cqw] h-[11cqw] w-full"><path d={`${SALES}V80H0Z`} fill="#dbe5ff" /><path d={SALES} fill="none" stroke="#2451d1" strokeWidth="2.500" vectorEffect="non-scaling-stroke" /></svg>
      </div>
      <div className={`sv mt-[1.6cqw] rounded-[1.2cqw] border bg-white px-[1.6cqw] py-[0.6cqw] text-[1.5cqw] ${line}`} style={step(5)}>
        {ORDERS.map(([id, who, sum, state], i) => <p key={id} className={`grid grid-cols-[1fr_2fr_1.2fr_auto] items-center py-[0.8cqw] ${i ? `border-t ${line}` : ''}`}><span className={muted}>{id}</span><span className="font-semibold">{who}</span><span>{sum}</span><span className={`w-[8cqw] rounded-full py-[0.3cqw] text-center text-[1.3cqw] font-semibold ${state === 'Sent' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-[#fef3c7] text-[#92400e]'}`}>{state}</span></p>)}
      </div>
    </div>
  </div>
)
const BusinessPhone = () => (
  <div className="h-full bg-[#f5f7fb] px-[7cqw] pt-[20cqw] text-[#182033]">
    <p className="text-[9cqw] font-bold">Today</p>
    <div className="sv mt-[5cqw] rounded-[6cqw] bg-[#2451d1] p-[6cqw] text-white" style={step(1)}><p className="text-[6cqw]">Sales</p><p className="text-[12cqw] font-bold">₹38,200</p></div>
    {[[Truck, 'Order sent', 'Nova Interiors'], [CreditCard, 'Payment received', '₹18,900'], [Boxes, 'Stock is low', '5 items to reorder']].map(([Icon, title, note], i) => (
      <div key={title} className={`sv mt-[5cqw] flex items-center gap-[4cqw] rounded-[5cqw] border bg-white p-[4.500cqw] ${line}`} style={step(i + 2)}><Icon className="size-[10cqw] shrink-0 text-[#2451d1]" /><p className="text-[6cqw] font-semibold leading-snug">{title}<span className={`block text-[5.400cqw] font-normal ${muted}`}>{note}</span></p></div>
    ))}
  </div>
)

const Ai = () => (
  <div className="grid h-full grid-cols-[1fr_30cqw] bg-white text-[#1c1b2e]">
    <div className="flex flex-col p-[3cqw] text-[1.8cqw]">
      <p className={`flex items-center gap-[1.4cqw] border-b pb-[1.8cqw] font-bold ${line}`}><span className="flex size-[4cqw] items-center justify-center rounded-full bg-[#5b3fd6] text-white"><Sparkles className="size-[2.2cqw]" /></span><span>Support assistant<span className="block text-[1.4cqw] font-medium text-[#15803d]">Online</span></span></p>
      <p className="sv ml-auto mt-[2.4cqw] rounded-[1.6cqw] rounded-br-[0.3cqw] bg-[#5b3fd6] px-[2cqw] py-[1.3cqw] text-white" style={step(1)}>Where is my order?</p>
      <div className="sv mt-[1.8cqw] w-[44cqw] rounded-[1.6cqw] rounded-bl-[0.3cqw] bg-[#f2f0fb] px-[2cqw] py-[1.5cqw]" style={step(3)}>
        <p>It left our warehouse this morning and arrives tomorrow before 6 pm.</p>
        <p className="mt-[1.2cqw] flex items-center gap-[1.2cqw] rounded-[1cqw] bg-white p-[1.2cqw] text-[1.6cqw] font-semibold"><Truck className="size-[2.4cqw] text-[#5b3fd6]" />Order #2291, on its way</p>
      </div>
      <p className="sv ml-auto mt-[1.8cqw] rounded-[1.6cqw] rounded-br-[0.3cqw] bg-[#5b3fd6] px-[2cqw] py-[1.3cqw] text-white" style={step(5)}>Perfect, thank you!</p>
      <p className={`mt-auto flex items-center justify-between rounded-full border py-[1cqw] pl-[2cqw] pr-[1cqw] ${line} ${muted}`}>Ask anything<span className="flex size-[3.4cqw] items-center justify-center rounded-full bg-[#5b3fd6] text-white"><Send className="size-[1.7cqw]" /></span></p>
    </div>
    <div className="bg-[#f7f6fc] p-[2.6cqw]">
      <p className="text-[1.8cqw] font-bold">Connected</p>
      {[[CreditCard, 'Payments'], [Truck, 'Delivery'], [MessageCircle, 'Messages'], [Package, 'Stock'], [CalendarDays, 'Calendar']].map(([Icon, label], i) => <p key={label} className={`sv mt-[1.4cqw] flex items-center gap-[1.4cqw] rounded-[1.1cqw] border bg-white p-[1.6cqw] text-[1.7cqw] font-semibold ${line}`} style={step(i + 1)}><Icon className="size-[2.3cqw] text-[#5b3fd6]" />{label}<Check className="ml-auto size-[2cqw] text-[#15803d]" strokeWidth={3} /></p>)}
    </div>
  </div>
)
const AiPhone = () => (
  <div className="flex h-full flex-col bg-white px-[7cqw] pb-[10cqw] pt-[20cqw] text-[6.300cqw] leading-snug text-[#1c1b2e]">
    <p className="flex items-center gap-[4cqw] text-[7.500cqw] font-bold"><span className="flex size-[15cqw] items-center justify-center rounded-full bg-[#5b3fd6] text-white"><Sparkles className="size-[8cqw]" /></span>Assistant</p>
    <p className="sv ml-auto mt-[10cqw] w-[66cqw] rounded-[6cqw] rounded-br-[1cqw] bg-[#5b3fd6] p-[5cqw] text-white" style={step(1)}>Do you have this in blue?</p>
    <p className="sv mt-[6cqw] w-[72cqw] rounded-[6cqw] rounded-bl-[1cqw] bg-[#f2f0fb] p-[5cqw]" style={step(3)}>Yes, 4 are in stock. Shall I add one to your cart?</p>
    <p className="sv ml-auto mt-[6cqw] rounded-[6cqw] rounded-br-[1cqw] bg-[#5b3fd6] p-[5cqw] text-white" style={step(5)}>Yes please</p>
    <span className={`mt-auto rounded-full border px-[6cqw] py-[4.500cqw] ${line} ${muted}`}>Ask anything</span>
  </div>
)

export const screens = [
  { id: 'website', label: 'Business websites', url: 'evermist.example', Desktop: Website, Phone: WebsitePhone, file: 'Home.jsx', code: `export default function Home() {
  const rooms = useRooms()

  return (
    <Hero image="lake.webp">
      <h1>Wake up by the lake</h1>
      <RoomList rooms={rooms} />
    </Hero>
  )
}` },
  { id: 'store', label: 'Online stores', url: 'kilnandclay.example', Desktop: Store, Phone: StorePhone, file: 'Shop.jsx', code: `export default function Shop() {
  const { add } = useCart()
  const items = useProducts("new")

  return (
    <Grid columns={4}>
      {items.map((item) => (
        <Product {...item} onAdd={add} />
      ))}
    </Grid>` },
  { id: 'booking', label: 'Booking systems', url: 'bloomdental.example', Desktop: Booking, Phone: BookingPhone, file: 'booking.js', code: `export async function book(slot) {
  const free = await isFree(slot)
  if (!free) return "taken"

  const visit = await save(slot)
  await sendReminder({
    to: visit.email,
    before: "1 day",
  })
  return visit` },
  { id: 'business', label: 'Business software', url: 'ledgerly.example', Desktop: Business, Phone: BusinessPhone, file: 'Overview.jsx', code: `export default function Overview() {
  const { sales, orders } = useLive()

  return (
    <Dashboard>
      <Chart title="Sales" data={sales} />
      <Orders rows={orders} />
      <LowStock limit={5} />
    </Dashboard>
  )` },
  { id: 'ai', label: 'AI and integrations', url: 'support.example', Desktop: Ai, Phone: AiPhone, file: 'assistant.js', code: `export async function reply(question) {
  const order = await findOrder(question)

  return ask({
    question,
    facts: [order, delivery, stock],
    rule: "Only answer from facts",
  })
}` },
]
