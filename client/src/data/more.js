// Content for the sections added to each page. Facts come from the projects. Lines about how
// you like to work are written for you: change any that are not true.

// Home: a ribbon of the kinds of work done.
export const ribbon = ['Business websites', 'E-commerce websites', 'Shopify theme customization', 'Booking platforms', 'Multi-vendor marketplaces', 'Embroidery software', 'Bookkeeping software', 'GST billing', 'Live dashboards', 'Payment checkout', 'AI chat support']

// Home: the manual work each project is built to replace.
export const changes = [
  { before: 'Phone calls to check whether a car is free', after: 'Customers see free dates and book online, with or without a driver', project: 'gocruze' },
  { before: 'Every label running its own small shop', after: 'One storefront, where each seller manages their own products and stock', project: 'orla' },
  { before: 'Production written down in a register', after: 'A live floor view showing what each machine is working on', project: 'embroidery-erp' },
  { before: 'Profit worked out by hand at month end', after: 'A profit report built from the orders, costs and wages already recorded', project: 'embroidery-erp' },
  { before: 'Money spread across bank apps, cash and a notebook', after: 'One ledger showing balances, loans, dues and what is coming next', project: 'hisabflow' },
]

// Home: where to go next. `to` is a page name.
export const routes = {
  job: [
    { title: 'Two minutes: the summary', text: 'My current role, the position I want next and a one-page resume.', to: 'experience' },
    { title: 'Ten minutes: a case study', text: 'The problem, the engineering decisions, what each one cost and what I would improve.', to: '/projects/embroidery-erp' },
    { title: 'Half an hour: the code', text: 'All four products are public on GitHub, including their tests.', to: 'https://github.com/rushik-vavdiya' },
  ],
  freelance: [
    { title: 'Find what you need', text: 'Fifteen services, with who each one suits and exactly what is included.', to: 'services' },
    { title: 'See it working', text: 'Booking, bookkeeping, marketplace and business software, with real screens and two live sites.', to: 'projects' },
    { title: 'Describe your project', text: 'A few lines are enough. You get questions back, then a written scope.', to: 'contact' },
  ],
}

// About: honest signals about who this suits.
export const fit = {
  job: {
    yes: ['You want one engineer who can take a feature from data model to screen', 'Your team reviews code and writes decisions down', 'Correct data matters in your product: orders, money, bookings or stock', 'You need websites, online stores or MERN applications'],
    no: ['You need years of experience leading a large team', 'You are looking for a design-only role', 'You need a native iOS or Android developer'],
  },
  freelance: {
    yes: ['You want to speak directly with the person building it', 'You have a real process that software should fit, not the other way round', 'You can look at a working preview and give feedback', 'You want to own the code at the end'],
    no: ['You need a large team starting tomorrow', 'You only need a logo or printed material', 'You want a fixed price before the scope is clear'],
  },
}

// Skills: the path of one request through an application.
export const requestFlow = [
  { title: 'Screen', tool: 'React', text: 'Someone presses a button. The interface answers at once and sends only what is needed.' },
  { title: 'Gate', tool: 'JWT and roles', text: 'The server checks who is asking and what they are allowed to do.' },
  { title: 'Check', tool: 'Zod', text: 'Every field is validated again, because the browser can never be trusted.' },
  { title: 'Work', tool: 'Express', text: 'The business rules run in one place: prices, stock, bookings and status changes.' },
  { title: 'Record', tool: 'MongoDB', text: 'Changes that belong together are saved in one transaction, or not at all.' },
  { title: 'Update', tool: 'Socket.IO', text: 'Everyone else looking at the same data sees the change without refreshing.' },
]

// Skills: how quality is protected, and where.
export const quality = [
  { title: 'Two customers cannot book the same car', text: 'Each booking is checked and saved in one database transaction, even when two arrive together.', project: 'gocruze' },
  { title: 'The last item cannot be sold twice', text: 'Stock only goes down if enough is left at that exact moment. Otherwise the whole order is refused.', project: 'orla' },
  { title: 'Every accounting entry balances', text: 'Records are reversed, never deleted, and automated tests confirm the books still add up.', project: 'embroidery-erp' },
  { title: 'A double click does not record money twice', text: 'Each payment carries a one-time key, so sending it twice still saves it once.', project: 'hisabflow' },
]

// Experience: how the start would look.
export const firstWeeks = {
  job: [
    { when: 'Week 1', title: 'Listen and set up', text: 'Run the project, read the code and learn how the team works.' },
    { when: 'Week 2', title: 'Ship something small', text: 'A fix or small feature that goes through your full review process.' },
    { when: 'Weeks 3 and 4', title: 'Take a feature', text: 'Own one piece from interface to database, with regular updates.' },
    { when: 'After that', title: 'Own an area', text: 'Look after part of the product and improve it over time.' },
  ],
  freelance: [
    { when: 'First', title: 'Understand the business', text: 'We go through how the work happens today and where it slows down.' },
    { when: 'Then', title: 'Agree the scope', text: 'You get a written list of what will be built, and an estimate.' },
    { when: 'Next', title: 'See a working preview', text: 'The most important screen first, so feedback comes early.' },
    { when: 'Until launch', title: 'Build and review', text: 'New parts arrive in stages, and you try each one.' },
  ],
}

// Experience: claims a visitor can check for themselves.
export const proof = {
  job: [
    { claim: 'Correct when two users act at once', demo: 'race', evidence: 'Bookings for the same car are serialised in a transaction, so dates can never be sold twice.', project: 'gocruze' },
    { claim: 'Tested, not just demonstrated', demo: 'tests', evidence: '96 automated tests cover the path from order to profit report, permissions and data isolation.', project: 'embroidery-erp' },
    { claim: 'Designed to be extended', demo: 'apps', evidence: 'Four apps share one codebase, and a separate CRM connects through an API and signed webhooks.', project: 'orla' },
    { claim: 'Shipped and online', demo: 'live', evidence: 'HisabFlow and GoCruze run on Vercel with their APIs on Render. You can open them now.', project: 'hisabflow' },
  ],
  freelance: [
    { claim: 'You can try it yourself', demo: 'live', evidence: 'GoCruze is online. Browse the cars and follow the booking from start to finish.', project: 'gocruze' },
    { claim: 'Payments are checked twice', demo: 'payment', evidence: 'Razorpay confirms a payment, and the server verifies it before any order is created.', project: 'orla' },
    { claim: 'It fits how a trade works', demo: 'trade', evidence: 'Job cards, GST invoices, wages and stitch files, in English, Gujarati and Hindi.', project: 'embroidery-erp' },
    { claim: 'Your figures stay right', demo: 'tests', evidence: '30 automated tests check balances, loan schedules, bills and invoices each time they are run.', project: 'hisabflow' },
  ],
}

// Experience: what a hiring team or a client judges, answered with something I did.
export const evaluate = {
  job: [
    { area: 'Problem solving', answer: 'Wrote readers and writers for embroidery machine formats, where one wrong byte moves a needle. Every export is read back and compared before it is offered.', project: 'embroidery-erp' },
    { area: 'System design', answer: 'Kept the CRM apart from the store, with its own database, a public API, scoped keys and signed webhooks, so either one can change without breaking the other.', project: 'orla' },
    { area: 'Code quality', answer: 'Organised each server by feature, with routes, validation, business rules and data in separate files. 262 automated tests pass across the ERP, the CRM and HisabFlow.', project: 'embroidery-erp' },
    { area: 'Ownership', answer: 'Took the product from data model to deployment alone: customer, driver and admin areas, live updates, agreements and hosting.', project: 'gocruze' },
    { area: 'Communication', answer: 'Kept a decision log, a user guide and an open list of known limits beside the code, so the next person does not have to guess.', project: 'embroidery-erp' },
  ],
  freelance: [
    { area: 'Will it fit my business?', answer: 'The ERP follows a real trade step by step: enquiry, design approval, production, invoice and profit, in three languages.', project: 'embroidery-erp' },
    { area: 'Can my staff run it?', answer: 'Customers, drivers and the office each get their own screens, showing only what that person needs.', project: 'gocruze' },
    { area: 'Is my data safe?', answer: 'Every request is checked on the server, each role has limits, and one business can never open the records of another.', project: 'embroidery-erp' },
    { area: 'Can it grow later?', answer: 'The marketplace began with a storefront. Seller, admin and delivery apps were added on the same foundation.', project: 'orla' },
    { area: 'Can someone else take over?', answer: 'Projects come with setup steps, folder rules and written decisions, so you never depend on one person.', project: 'embroidery-erp' },
  ],
}

// Services: choices in the project planner.
export const planner = {
  types: ['Online store', 'Booking website', 'Business software', 'Improve an existing site', 'Something else'],
  needs: ['Design', 'Online payments', 'Admin panel', 'Customer accounts', 'Reports and exports', 'Live updates', 'AI chat support', 'More than one language'],
  stages: ['Only an idea so far', 'Content and plan ready', 'Already live'],
}

// Services: what the client prepares.
export const clientNeeds = [
  { title: 'One person who decides', text: 'Questions get answered quickly when there is a single point of contact.' },
  { title: 'Your goals, in plain words', text: 'What should be easier once this is finished?' },
  { title: 'Logo, photos and product details', text: 'Whatever you already have. Missing pieces can be planned together.' },
  { title: 'Access to existing accounts', text: 'Your domain, store or hosting, if you have them. You stay the owner.' },
  { title: 'A deadline, if there is one', text: 'A launch or season date changes what should be built first.' },
]

// Contact: ready-made openings that fill in the form.
export const starters = {
  job: [
    { title: 'Invite me to an interview', subject: 'Interview invitation', message: 'Hello Rushik,\n\nWe would like to talk to you about a role.\n\nRole:\nCompany:\nSuggested times:' },
    { title: 'Share a job description', subject: 'Role details', message: 'Hello Rushik,\n\nHere are the details of a role that may suit you.\n\nRole:\nLocation or remote:\nMain technologies:' },
    { title: 'Ask about a project', subject: 'Question about a project', message: 'Hello Rushik,\n\nI have a question about one of your projects.\n\nProject:\nQuestion:' },
  ],
  freelance: [
    { title: 'Start something new', subject: 'New project', message: 'Hello Rushik,\n\nI would like to build something new.\n\nWhat it should do:\nWho will use it:\nDeadline, if any:' },
    { title: 'Improve my store or site', subject: 'Improve an existing site', message: 'Hello Rushik,\n\nI have a site that needs work.\n\nSite address:\nWhat should be better:' },
    { title: 'Ask a quick question', subject: 'Quick question', message: 'Hello Rushik,\n\nI have a question before starting a project.\n\nQuestion:' },
  ],
}

// Contact: what happens after a message.
export const nextSteps = {
  job: [
    { title: 'I read your message', text: 'It comes straight to me, not to an agency.' },
    { title: 'I reply by email', text: 'With answers, my resume and times I am free to talk.' },
    { title: 'We talk', text: 'About the role, the team and any task you would like me to do.' },
  ],
  freelance: [
    { title: 'I read your message', text: 'It comes straight to the person who would build it.' },
    { title: 'I reply with questions', text: 'Usually a few, so I understand the goal before suggesting anything.' },
    { title: 'You get a written scope', text: 'What will be built and an estimate. You decide with no obligation.' },
  ],
}
