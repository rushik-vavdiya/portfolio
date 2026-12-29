import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const file = fileURLToPath(new URL('../.env', import.meta.url))
if (existsSync(file)) process.loadEnvFile(file)

const need = (name) => {
  if (!process.env[name]) throw new Error(`Missing ${name} in server/.env`)
  return process.env[name]
}

// MongoDB database names cannot contain / \ . " $ or spaces.
const rawDb = process.env.DB_NAME || 'portfolio'
const dbName = rawDb.replace(/[/\\."$\s]+/g, '_')
if (dbName !== rawDb) console.warn(`DB_NAME "${rawDb}" is not a valid database name. Using "${dbName}".`)

export const env = {
  production: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5050,
  frontendUrls: [...new Set([
    ...(process.env.FRONTEND_URL || 'http://localhost:5173').split(',').map((u) => u.trim().replace(/\/$/, '')),
    'http://localhost:5173',
    'http://localhost:4173',
    'https://rushik-vavdiya-portfolio.vercel.app',
    'https://rushik-vavdiya.vercel.app',
  ])],
  mongoUri: need('MONGODB_URI'),
  dbName,
  jwtSecret: need('JWT_ACCESS_SECRET'),
  accessTtl: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  refreshDays: Number(process.env.REFRESH_TOKEN_EXPIRES_DAYS) || 7,
  sameSite: process.env.COOKIE_SAME_SITE || 'lax',
  cloudinary: {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  },
  mail: {
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT) || 587,
    from: process.env.MAIL_FROM_EMAIL,
    password: process.env.MAIL_PASSWORD,
    logOnly: process.env.MAIL_LOG_ONLY === 'true',
  },
}
