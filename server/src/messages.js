import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { isValidObjectId } from 'mongoose'
import nodemailer from 'nodemailer'
import { requireAdmin } from './auth.js'
import { env } from './env.js'
import { Admin, Message } from './models.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const clean = (v, max) => String(v ?? '').trim().slice(0, max)
const oneLine = (v) => v.replace(/[\r\n]+/g, ' ')

export const transport = env.mail.host && env.mail.from
  ? nodemailer.createTransport({ host: env.mail.host, port: env.mail.port, secure: env.mail.port === 465, auth: { user: env.mail.from, pass: env.mail.password } })
  : null

async function notify(doc) {
  const admin = await Admin.findOne().sort({ createdAt: 1 })
  const to = admin?.email ?? env.mail.from
  if (env.mail.logOnly || !transport) {
    console.log(`[mail not sent] New portfolio message "${doc.subject}" would go to the admin.`)
    return false
  }
  await transport.sendMail({ from: env.mail.from, to, replyTo: doc.email, subject: oneLine(`Portfolio: ${doc.subject}`), text: `${doc.message}\n\n${doc.name}\n${doc.email}` })
  return true
}

export const messages = Router()
const limiter = rateLimit({ windowMs: 60 * 60000, limit: 5, message: { error: 'Too many messages. Please email me instead.' } })

messages.post('/messages', limiter, async (req, res) => {
  const body = req.body ?? {}
  // A hidden field that only bots fill in.
  if (body.website) return res.json({ ok: true })
  const data = { name: clean(body.name, 100), email: clean(body.email, 200), subject: clean(body.subject, 200), message: clean(body.message, 5000) }
  if (data.name.length < 2 || !EMAIL.test(data.email) || data.subject.length < 3 || data.message.length < 20) return res.status(400).json({ error: 'Please check the form fields.' })
  const doc = await Message.create(data)
  // The message is saved even when the email fails.
  try {
    if (await notify(doc)) await doc.updateOne({ emailed: true })
  } catch (error) {
    console.error('Could not email a new message:', error.message)
  }
  res.status(201).json({ ok: true })
})

messages.get('/admin/messages', requireAdmin, async (req, res) => {
  res.json(await Message.find().sort({ createdAt: -1 }).limit(200).lean())
})
messages.param('id', (req, res, next, id) => (isValidObjectId(id) ? next() : res.status(404).json({ error: 'Message not found.' })))
messages.patch('/admin/messages/:id', requireAdmin, async (req, res) => {
  await Message.findByIdAndUpdate(req.params.id, { read: Boolean(req.body?.read) })
  res.json({ ok: true })
})
messages.delete('/admin/messages/:id', requireAdmin, async (req, res) => {
  await Message.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
})
