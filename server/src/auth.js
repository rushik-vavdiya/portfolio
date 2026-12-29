import { createHash, randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import jwt from 'jsonwebtoken'
import { env } from './env.js'
import { Admin, Session } from './models.js'

const COOKIE = 'portfolio_refresh'
// The audience keeps tokens from other apps that share the secret from working here.
const AUDIENCE = 'portfolio-admin'
const hash = (token) => createHash('sha256').update(token).digest('hex')
const cookie = () => ({ httpOnly: true, sameSite: env.sameSite, secure: env.production || env.sameSite === 'none', path: '/api/auth' })

async function startSession(res, admin) {
  const token = randomBytes(48).toString('hex')
  const maxAge = env.refreshDays * 86400000
  await Session.create({ admin: admin._id, tokenHash: hash(token), expiresAt: new Date(Date.now() + maxAge) })
  res.cookie(COOKIE, token, { ...cookie(), maxAge })
  return { email: admin.email, accessToken: jwt.sign({ sub: String(admin._id) }, env.jwtSecret, { algorithm: 'HS256', audience: AUDIENCE, expiresIn: env.accessTtl }) }
}

export async function requireAdmin(req, res, next) {
  try {
    const token = (req.headers.authorization || '').replace(/^Bearer /, '')
    const { sub } = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'], audience: AUDIENCE })
    req.admin = await Admin.findById(sub)
    if (!req.admin) throw new Error('gone')
  } catch {
    return res.status(401).json({ error: 'Please sign in again.' })
  }
  next()
}

export const auth = Router()
const limiter = rateLimit({ windowMs: 15 * 60000, limit: 10, skipSuccessfulRequests: true, message: { error: 'Too many attempts. Try again in 15 minutes.' } })
// Used when the email is unknown, so both cases take the same time.
const dummy = bcrypt.hashSync(randomBytes(16).toString('hex'), 12)

auth.post('/login', limiter, async (req, res) => {
  const { email, password } = req.body ?? {}
  if (typeof email !== 'string' || typeof password !== 'string' || email.length > 200 || password.length > 200) return res.status(400).json({ error: 'Enter your email and password.' })
  const admin = await Admin.findOne({ email: email.trim().toLowerCase() })
  const ok = await bcrypt.compare(password, admin?.passwordHash ?? dummy)
  if (!admin || !ok) return res.status(401).json({ error: 'Wrong email or password.' })
  res.json(await startSession(res, admin))
})

const refreshLimiter = rateLimit({ windowMs: 15 * 60000, limit: 120, message: { error: 'Too many requests. Try again later.' } })

auth.post('/refresh', refreshLimiter, async (req, res) => {
  const token = typeof req.cookies?.[COOKIE] === 'string' && req.cookies[COOKIE]
  // Each refresh token works once.
  const session = token && (await Session.findOneAndDelete({ tokenHash: hash(token), expiresAt: { $gt: new Date() } }))
  const admin = session && (await Admin.findById(session.admin))
  if (!admin) return res.status(401).json({ error: 'Not signed in.' })
  res.json(await startSession(res, admin))
})

auth.post('/logout', async (req, res) => {
  const token = req.cookies?.[COOKIE]
  if (typeof token === 'string' && token) await Session.deleteOne({ tokenHash: hash(token) })
  res.clearCookie(COOKIE, cookie()).json({ ok: true })
})

auth.post('/password', limiter, requireAdmin, async (req, res) => {
  const { current, next } = req.body ?? {}
  if (typeof next !== 'string' || next.length < 10) return res.status(400).json({ error: 'The new password needs at least 10 characters.' })
  if (next.length > 72) return res.status(400).json({ error: 'The new password can be at most 72 characters.' })
  if (!(await bcrypt.compare(String(current ?? ''), req.admin.passwordHash))) return res.status(400).json({ error: 'The current password is wrong.' })
  req.admin.passwordHash = await bcrypt.hash(next, 12)
  await req.admin.save()
  await Session.deleteMany({ admin: req.admin._id })
  res.json(await startSession(res, req.admin))
})
