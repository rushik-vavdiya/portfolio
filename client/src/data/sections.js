// Text for the extra page sections. Keep every line true to the work: no invented clients or results.

export const builds = [
  { id: 'stores', scene: 'store', icon: 'bag', title: 'Online stores', text: 'Shopify stores and custom marketplaces, from catalogue structure to checkout and order tracking.', points: ['Shopify themes and custom sections', 'Product variants and inventory', 'Cart, checkout and payments', 'Separate seller and delivery apps'], project: 'orla' },
  { id: 'booking', scene: 'booking', icon: 'layers', title: 'Booking platforms', text: 'Customers choose and book online while staff manage the jobs from their own screens.', points: ['Self-serve booking flows', 'Customer, driver and admin areas', 'Online agreements and documents', 'Notifications and reminders'], project: 'gocruze' },
  { id: 'business', scene: 'business', icon: 'dashboard', title: 'Business software', text: 'One system in place of registers and spreadsheets, for production, billing or bookkeeping, shaped around how the work actually happens.', points: ['Orders and production tracking', 'GST billing, bookkeeping and payroll', 'Role-based screens', 'PDF documents and exports'], project: 'embroidery-erp' },
  { id: 'connect', scene: 'connect', icon: 'sparkles', title: 'Integrations and AI', text: 'Connecting outside services and adding AI features where they save people real time.', points: ['Payment gateways', 'Chatbot support', 'Image and file storage', 'Live updates over sockets'], project: 'gocruze' },
]

export const principles = [
  { title: 'Write it down before building it', text: 'A page of scope is cheaper to change than a week of code. Decisions are recorded with their reasons.', example: 'The embroidery ERP began with a written brief and still carries its decision log.' },
  { title: 'Never trust the browser', text: 'Screens help people avoid mistakes. The server is what enforces the rules.', example: 'GoCruze validates every request again and checks the role before doing anything.' },
  { title: 'Let the database guard the truth', text: 'Changes that belong together are saved together, or not at all.', example: 'In ORLA, an order and its stock change succeed or fail as one. In HisabFlow, so do a payment and both balances.' },
  { title: 'Say what is not finished', text: 'Known limits are listed openly, because surprises cost more than bad news.', example: 'Every case study ends with what I would improve next.' },
]

export const now = [
  { label: 'Working as', value: 'Web Developer', note: 'KG Krunch Solution, since June 2026' },
  { label: 'Building', value: 'MERN products', note: 'Booking, finance, commerce and business software' },
  { label: 'Running', value: 'Astrix Code', note: 'Independent work for store owners and businesses' },
  { label: 'Based in', value: 'Surat, India', note: 'Indian Standard Time, UTC +5:30' },
]

export const integrations = [
  { name: 'Razorpay', use: 'Payments', where: 'ORLA' },
  { name: 'Gemini API', use: 'Chatbot support', where: 'GoCruze' },
  { name: 'Socket.IO', use: 'Live updates', where: 'GoCruze, ORLA, ERP' },
  { name: 'Cloudinary', use: 'Image storage', where: 'GoCruze, ORLA' },
  { name: 'Google sign-in', use: 'Authentication', where: 'ORLA' },
  { name: 'Vercel', use: 'Front-end hosting', where: 'GoCruze, HisabFlow' },
  { name: 'Render', use: 'API hosting', where: 'GoCruze, HisabFlow' },
  { name: 'Zod', use: 'Input validation', where: 'GoCruze, HisabFlow, ERP' },
]

export const tracks = [
  { id: 'web', icon: 'monitor', title: 'Web development, at work', text: 'My current role: building websites and online stores for a company, where changes reach real visitors.', items: ['Business websites', 'E-commerce websites', 'Shopify theme customization', 'Page speed and mobile experience'] },
  { id: 'mern', icon: 'code', title: 'MERN, end to end', text: 'My own products, where I make every decision from the data model to the hosting.', items: ['React interfaces', 'Express REST APIs', 'MongoDB data modelling', 'Deployment and environment setup'] },
]

export const lookingFor = {
  roles: ['Full-Stack Developer', 'MERN Stack Developer', 'Web Developer', 'Software Engineer'],
  bring: ['Features delivered from data model to interface', 'Four complete products with public code', '262 passing automated tests across three of them', 'Daily website and e-commerce work in a professional team'],
  want: ['A product that people depend on', 'Thorough code review and engineers to learn from', 'Problems of scale I have not met yet', 'Room to grow into system design'],
}

export const engagements = [
  { title: 'Start something new', fit: 'You have an idea or a manual process, and nothing built yet.', steps: ['A call, then a written scope and estimate', 'The most important screen first, as a working preview', 'Launch, handover and a walkthrough for your team'], cta: 'New product inquiry' },
  { title: 'Improve what exists', fit: 'You have a store or application that is slow, dated or missing something.', steps: ['A review of what you have, with findings in plain words', 'A short list of changes, in the order that helps most', 'Work on a copy first, then a checked release'], cta: 'Improvement inquiry' },
  { title: 'Keep it healthy', fit: 'Your site is live and you want someone who knows it.', steps: ['Fixes when something breaks', 'Regular updates and speed checks', 'Small improvements as your business changes'], cta: 'Maintenance inquiry' },
]

// These are promises to clients. Remove any you would not keep.
export const handover = [
  { title: 'The source code', text: 'The repository for your project, so you are never locked in.' },
  { title: 'A running deployment', text: 'Live on your domain, with the environment settings documented.' },
  { title: 'Admin access', text: 'Accounts and roles for your team to manage daily changes.' },
  { title: 'A walkthrough', text: 'A session showing how to use what was built.' },
  { title: 'Setup notes', text: 'Written steps so another developer can run it.' },
  { title: 'Support options', text: 'A way to get fixes and updates after launch.' },
]
