import mongoose from 'mongoose'
import { env } from './env.js'

// Collection names are prefixed so this app never touches another app's data.
const model = (name, collection, shape, options) => mongoose.model(name, new mongoose.Schema(shape, { timestamps: true, ...options }), collection)

export const Content = model('Content', 'portfolio_content', { key: { type: String, unique: true, required: true }, value: mongoose.Schema.Types.Mixed }, { minimize: false })
export const Draft = model('Draft', 'portfolio_drafts', { key: { type: String, unique: true, required: true }, value: mongoose.Schema.Types.Mixed }, { minimize: false })
export const Admin = model('Admin', 'portfolio_admins', { email: { type: String, unique: true, required: true, lowercase: true, trim: true }, passwordHash: { type: String, required: true } })
export const Session = model('Session', 'portfolio_sessions', { admin: { type: mongoose.Schema.Types.ObjectId, required: true }, tokenHash: { type: String, unique: true }, expiresAt: { type: Date, expires: 0 } })
export const Message = model('Message', 'portfolio_messages', { name: String, email: String, subject: String, message: String, read: { type: Boolean, default: false }, emailed: { type: Boolean, default: false } })
export const StoredFile = model('StoredFile', 'portfolio_files', { name: String, mime: String, data: Buffer })

export const connect = () => mongoose.connect(env.mongoUri, { dbName: env.dbName, serverSelectionTimeoutMS: 10000 })
