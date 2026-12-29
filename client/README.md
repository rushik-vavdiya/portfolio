# Portfolio (React + Vite + Tailwind CSS)

```
npm run build    # output in dist/, plus dist-ssr/ for the server to render pages
npm run images   # rebuild AVIF/WebP copies after changing photos in public/
```

Deploy `dist-ssr/` next to `dist/` so the server can render pages with your published content.

## Edit your content
- `src/config/portfolioConfig.js`: active mode, name, headlines, CTAs, sections and order, themes, resume, social links.
- `src/data/`: projects, skills, experience, services, testimonials, education, numbers, strengths, FAQ, clients, GitHub.
- `public/projects/`: project screenshots. `public/profile.jpg`: photo.
- `public/resume.pdf`: generated from the site data. Replace it if you have your own.

## Pages
Each menu item is its own route, listed in `src/config/pages.js`. `vercel.json` is for static hosting on Vercel.

## SEO
Edit search and social settings in the SEO tab of `/admin`, including the site URL. Defaults are in `src/data/seo.js`.
The server writes each page's tags, `sitemap.xml` and `robots.txt` from your published content. A static host such as Vercel only serves the copies made at build time.

## Full-time and freelance views
Visitors switch with the control at the top. `?mode=freelance` or `?mode=job` opens a view directly, so you can send recruiters and clients different links. Real client logos go in `src/data/clients.js`.

## Theme colours
Pick one of six combinations, or set your own colours, under Theme colours in `/admin`. The combinations are in `src/utils/theme.js`.

## Admin panel

All content is edited at `/admin`. The server is in `../server` and reads `server/.env`.

1. `cd server` then `npm install`
2. `npm run create-admin` (once, to choose your email and password)
3. `npm run dev` for the API, and `npm run dev` in `client` for the site

The files in `src/config` and `src/data` are now the defaults. Anything saved in the admin panel is stored in MongoDB (collections named `portfolio_*`) and overrides them.

For hosting, either build the client and run the server, which serves both, or host them separately: set `VITE_API_URL` for the client, and `FRONTEND_URL` and `COOKIE_SAME_SITE=none` for the server.

## Before publishing
- Review the project case study text.
- Testimonials and education are off until you add real entries and enable them.
- Set your real domain as the site URL in the SEO tab.
