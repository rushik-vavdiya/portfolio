import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { auth } from './auth.js'
import { compression } from './compress.js'
import { content } from './content.js'
import { env } from './env.js'
import { files } from './files.js'
import { messages } from './messages.js'
import { site } from './site.js'

export const app = express()
if (env.production) app.set('trust proxy', 1)
app.disable('x-powered-by')
// The content security policy for pages is set in site.js, once the built page is known.
app.use(helmet({ contentSecurityPolicy: false, frameguard: { action: 'sameorigin' }, referrerPolicy: { policy: 'strict-origin-when-cross-origin' }, crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use((req, res, next) => {
  res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()')
  next()
})
app.use(compression)
app.use('/api', cors({
  origin(origin, done) {
    done(null, !origin || env.frontendUrls.includes(origin) || /^https:\/\/rushik-vavdiya[\w-]*\.vercel\.app$/.test(origin))
  },
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization', 'If-None-Match'],
  exposedHeaders: ['ETag'],
}))
app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())

app.get('/api/health', (req, res) => res.set('Cache-Control', 'no-store').json({ ok: true }))
app.use('/api/auth', (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
}, auth)
app.use('/api', content, messages, files)
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))

// If the site has been built, this server can host it too.
await site(app)

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'The request could not be read.' })
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'This content is too large to save.' })
  if (error.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ error: 'Files can be up to 6 MB.' })
  const status = error.status ?? (error.name === 'MulterError' ? 400 : 500)
  if (status >= 500) console.error(error.message)
  res.status(status).json({ error: status >= 500 ? 'Something went wrong on the server.' : error.message })
})
