// Search and social settings. `{brand}` is replaced by the name of the view.
// An empty canonical or image uses the automatic one. Empty project fields use the project's own text.
const entry = (title, description, keywords) => ({ title, description, keywords, canonicalUrl: '', image: '', index: true })

export const seo = {
  // The one address used for canonical links, the sitemap and social previews.
  siteUrl: 'https://rushik-vavdiya.vercel.app',
  // Shared social preview image for each view.
  socialImage: { job: '/og/job.jpg', freelance: '/og/freelance.jpg' },
  twitterHandle: '',
  // Turn off to keep the whole site out of search engines.
  allowIndexing: true,

  pages: {
    home: {
      job: entry('{brand} — Full-Stack & MERN Developer', 'Full-stack developer in Surat. Four complete products with public code, 262 passing tests and case studies that explain every trade-off.', 'full-stack developer, MERN stack developer, React developer, Node.js developer, web developer, Surat'),
      freelance: entry('{brand} — Freelance Full-Stack Developer', 'Online stores, booking systems and business software, built by the developer you talk to. Written scope, working previews and code you own.', 'freelance full-stack developer, freelance web developer, e-commerce website, MERN development, web application development'),
    },
    about: {
      job: entry('About — {brand}', 'About a full-stack developer in Surat who builds websites, online stores and MERN products end to end.', 'about, full-stack developer, MERN developer, web developer'),
      freelance: entry('About — {brand}', 'Meet the developer behind Astrix Code and the principles behind the web applications and stores it builds.', 'Astrix Code, about, freelance developer'),
    },
    skills: {
      job: entry('Skills — {brand}', 'Technical skills across React, Node.js, Express, MongoDB and Shopify, with the projects where each tool is used.', 'React, Node.js, Express.js, MongoDB, Shopify, Liquid, Tailwind CSS'),
      freelance: entry('Skills — {brand}', 'The technologies used to build web applications and online stores, and the projects that use them.', 'React, Node.js, MongoDB, Shopify, web development stack'),
    },
    experience: {
      job: entry('Experience — {brand}', 'Career journey in web development and MERN products, the next role sought and a downloadable resume.', 'experience, resume, web developer, MERN developer'),
      freelance: entry('Experience — {brand}', 'Professional experience across websites, e-commerce, Shopify theme customization and full-stack MERN applications.', 'experience, web development, MERN development'),
    },
    projects: {
      job: entry('Projects — {brand}', 'Engineering case studies of a car rental platform, a bookkeeping app, a multi-vendor marketplace and an embroidery ERP, with decisions and trade-offs.', 'MERN projects, React projects, portfolio, case studies'),
      freelance: entry('Work — {brand}', 'Case studies of booking, e-commerce and business software built end to end.', 'web development portfolio, case studies, e-commerce development'),
    },
    services: {
      job: entry('Services — {brand}', 'Web development services for full-stack applications, Shopify stores and integrations.', 'web development services, Shopify development'),
      freelance: entry('Services — {brand}', 'Shopify stores, custom web applications, booking systems, business software, payment and AI integrations, and website maintenance.', 'Shopify store development, MERN development services, API integration, website maintenance'),
    },
    testimonials: {
      job: entry('Testimonials — {brand}', 'What people say about working together.', 'testimonials'),
      freelance: entry('Testimonials — {brand}', 'What clients say about working with Astrix Code.', 'client testimonials, Astrix Code'),
    },
    contact: {
      job: entry('Contact — {brand}', 'Get in touch about web development, full-stack, MERN and software engineering roles.', 'contact, hire developer, full-stack developer'),
      freelance: entry('Contact — {brand}', 'Tell Astrix Code about your web application or online store project.', 'contact, start a project, hire freelance developer'),
    },
  },

  // One entry per project slug. Projects without an entry use their own name, summary and image.
  projects: [],

  // One entry per service page, in the same way.
  services: [],
}
