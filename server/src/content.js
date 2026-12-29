import { createHash } from 'node:crypto'
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { requireAdmin } from './auth.js'
import { compressBody, encodingFor } from './compress.js'
import { Content, Draft } from './models.js'

export const KEYS = ['config', 'about', 'builds', 'clients', 'copy', 'education', 'engagements', 'experience', 'faq', 'github', 'handover', 'integrations', 'lookingFor', 'now', 'numbers', 'principles', 'processSteps', 'projects', 'seo', 'services', 'skillGroups', 'strengths', 'testimonials', 'tracks', 'ribbon', 'changes', 'routes', 'fit', 'requestFlow', 'quality', 'firstWeeks', 'proof', 'evaluate', 'planner', 'clientNeeds', 'starters', 'nextSteps']

const LINK_KEY = /(url|src|image|photo|logo)$/i
const SAFE_LINK = /^($|\/(?![/\\])|https?:\/\/|mailto:)/i
const COLOR = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i

// Accepts plain JSON only, with safe property names and safe links.
function check(value, key = '', depth = 0) {
  if (depth > 8) return 'The content is nested too deeply.'
  if (typeof value === 'string') {
    if (value.length > 5000) return 'A text field is too long.'
    if (['accent', 'accentSoft', 'deep'].includes(key) && !COLOR.test(value)) return 'Colours must be hex values such as #1d5a45.'
    if (key === 'to' && /^\s*(javascript|data|vbscript):/i.test(value)) return 'That link is not allowed.'
    return LINK_KEY.test(key) && !SAFE_LINK.test(value) ? `"${key}" must start with https://, http://, mailto: or /` : null
  }
  if (value === null || ['number', 'boolean'].includes(typeof value)) return null
  if (Array.isArray(value)) {
    if (value.length > 200) return 'A list is too long.'
    return value.map((item) => check(item, key, depth + 1)).find(Boolean) ?? null
  }
  if (typeof value !== 'object') return 'Unsupported value.'
  for (const [k, v] of Object.entries(value)) {
    if (k.startsWith('$') || k.includes('.') || k === '__proto__') return `Invalid field name "${k}".`
    const error = check(v, key === 'socialImage' ? 'image' : k, depth + 1)
    if (error) return error
  }
  return null
}

export const content = Router()

// Published content is kept in memory. It is dropped when it is edited here, and re-read in the
// background once a minute, so a visitor never waits for the database after the first load.
let snapshot = null
let snapshotAt = 0

async function load() {
  const docs = await Content.find({ key: { $in: KEYS } }).lean()
  const value = Object.fromEntries(docs.map((d) => [d.key, d.value]))
  const body = JSON.stringify(value)
  return { value, body, etag: `W/"${createHash('sha1').update(body).digest('base64url')}"`, packed: {} }
}

export function published() {
  if (!snapshot) {
    snapshotAt = Date.now()
    snapshot = load().catch((error) => {
      snapshot = null
      throw error
    })
  } else if (Date.now() - snapshotAt > 60000) {
    snapshotAt = Date.now()
    const stale = snapshot
    load().then(
      (next) => {
        // An edit made in the meantime wins over this older read.
        if (snapshot === stale) snapshot = Promise.resolve(next)
      },
      (error) => console.error(error.message),
    )
  }
  return snapshot
}
const listeners = new Set()
export const onContentChange = (fn) => listeners.add(fn)
function changed() {
  snapshot = null
  listeners.forEach((fn) => fn())
}

content.get('/content', async (req, res) => {
  const { body, etag, packed } = await published()
  res.set({ 'Cache-Control': 'public, max-age=30, stale-while-revalidate=120', ETag: etag })
  if (req.headers['if-none-match'] === etag) return res.status(304).end()
  res.type('json')
  const encoding = encodingFor(req)
  if (!encoding || body.length < 1024) return res.send(body)
  packed[encoding] ??= await compressBody(body, encoding)
  res.set('Content-Encoding', encoding).vary('Accept-Encoding').send(packed[encoding])
})

content.use('/admin', (req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
}, rateLimit({ windowMs: 15 * 60000, limit: 600, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'Too many requests. Wait a few minutes and try again.' } }))

content.param('key', (req, res, next, key) => (KEYS.includes(key) ? next() : res.status(404).json({ error: 'Unknown content.' })))

function invalid(key, value) {
  if (value === null || typeof value !== 'object') return 'Nothing to save.'
  const error = check(value)
  if (error) return error
  if (key === 'seo' && !/^https?:\/\/[^\s/?#]+(\/[^\s?#]*)?$/i.test(value.siteUrl ?? '')) return 'The site URL must start with https:// or http://'
  return null
}

// Everything the admin panel needs: published content, unpublished drafts and when each changed.
content.get('/admin/content', requireAdmin, async (req, res) => {
  const [live, drafts] = await Promise.all([Content.find({ key: { $in: KEYS } }).lean(), Draft.find({ key: { $in: KEYS } }).lean()])
  res.json({
    published: Object.fromEntries(live.map((d) => [d.key, d.value])),
    drafts: Object.fromEntries(drafts.map((d) => [d.key, d.value])),
    updated: Object.fromEntries(live.map((d) => [d.key, d.updatedAt])),
    drafted: Object.fromEntries(drafts.map((d) => [d.key, d.updatedAt])),
  })
})

// Publishing replaces the live content and clears its draft.
content.put('/admin/content/:key', requireAdmin, async (req, res) => {
  const { key } = req.params
  const { value } = req.body ?? {}
  const error = invalid(key, value)
  if (error) return res.status(400).json({ error })
  const doc = await Content.findOneAndUpdate({ key }, { value }, { upsert: true, returnDocument: 'after' })
  await Draft.deleteOne({ key })
  changed()
  res.json({ ok: true, updatedAt: doc.updatedAt })
})

content.delete('/admin/content/:key', requireAdmin, async (req, res) => {
  await Promise.all([Content.deleteOne({ key: req.params.key }), Draft.deleteOne({ key: req.params.key })])
  changed()
  res.json({ ok: true })
})

// Drafts are only visible to the admin until they are published.
content.put('/admin/drafts/:key', requireAdmin, async (req, res) => {
  const { key } = req.params
  const { value } = req.body ?? {}
  const error = invalid(key, value)
  if (error) return res.status(400).json({ error })
  const doc = await Draft.findOneAndUpdate({ key }, { value }, { upsert: true, returnDocument: 'after' })
  res.json({ ok: true, updatedAt: doc.updatedAt })
})

content.delete('/admin/drafts/:key', requireAdmin, async (req, res) => {
  await Draft.deleteOne({ key: req.params.key })
  res.json({ ok: true })
})
