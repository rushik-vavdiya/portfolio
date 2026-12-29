// Creates an admin, or resets the password if the email already exists.
import { createInterface } from 'node:readline'
import { Writable } from 'node:stream'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { Admin, Session, connect } from '../src/models.js'

function ask(question, hidden) {
  let muted = false
  const output = new Writable({ write(chunk, _, done) { if (!muted) process.stdout.write(chunk); done() } })
  const rl = createInterface({ input: process.stdin, output, terminal: true })
  return new Promise((resolve) => {
    rl.question(question, (answer) => { rl.close(); if (hidden) process.stdout.write('\n'); resolve(answer) })
    muted = Boolean(hidden)
  })
}

const email = (process.env.ADMIN_EMAIL || (await ask('Admin email: '))).trim().toLowerCase()
const password = process.env.ADMIN_PASSWORD || (await ask('Password (10+ characters, hidden): ', true))
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || password.length < 10) {
  console.error('Enter a valid email and a password of at least 10 characters.')
  process.exit(1)
}

await connect()
const admin = await Admin.findOneAndUpdate({ email }, { passwordHash: await bcrypt.hash(password, 12) }, { upsert: true, returnDocument: 'after' })
await Session.deleteMany({ admin: admin._id })
console.log(`Admin ready: ${email}. Sign in at /admin on your site.`)
await mongoose.disconnect()
