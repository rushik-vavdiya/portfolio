import { v2 as cloudinary } from 'cloudinary'
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { isValidObjectId } from 'mongoose'
import multer from 'multer'
import { requireAdmin } from './auth.js'
import { env } from './env.js'
import { StoredFile } from './models.js'

const cloud = Object.values(env.cloudinary).every(Boolean)
if (cloud) cloudinary.config({ ...env.cloudinary, secure: true })

// The file's first bytes decide its type, not the name or the header sent with it.
function sniff(b) {
  if (b.subarray(0, 5).toString() === '%PDF-') return 'application/pdf'
  if (b.subarray(0, 4).toString('hex') === '89504e47') return 'image/png'
  if (b.subarray(0, 3).toString('hex') === 'ffd8ff') return 'image/jpeg'
  if (b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP') return 'image/webp'
  return null
}

// Reads pixel dimensions from the image header.
function imageSize(b, mime) {
  try {
    if (mime === 'image/png') return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
    if (mime === 'image/webp') {
      const kind = b.toString('ascii', 12, 16)
      if (kind === 'VP8X') return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 }
      if (kind === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff }
      if (kind === 'VP8L') {
        const bits = b.readUInt32LE(21)
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }
      }
    }
    if (mime === 'image/jpeg') {
      for (let i = 2; i + 9 < b.length; ) {
        if (b[i] !== 0xff) return null
        const marker = b[i + 1]
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) }
        i += 2 + b.readUInt16BE(i + 2)
      }
    }
  } catch {
    // A damaged header only means the size is unknown.
  }
  return null
}

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 6 * 1024 * 1024, files: 1 } })
export const files = Router()

// Images go to Cloudinary when it is configured. PDFs (and images without it) are kept in MongoDB.
const uploadLimiter = rateLimit({ windowMs: 15 * 60000, limit: 60, message: { error: 'Too many uploads. Try again in a few minutes.' } })

files.post('/admin/upload', requireAdmin, uploadLimiter, upload.single('file'), async (req, res) => {
  const mime = req.file && sniff(req.file.buffer)
  if (!mime) return res.status(400).json({ error: 'Upload a PDF, PNG, JPG or WEBP file, up to 6 MB.' })
  if (cloud && mime.startsWith('image/')) {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'portfolio', resource_type: 'image', transformation: [{ width: 2000, height: 2000, crop: 'limit', quality: 'auto:good' }] },
        (error, value) => (error ? reject(error) : resolve(value)),
      ).end(req.file.buffer)
    })
    // The site adds f_auto, q_auto and responsive widths when it shows the image.
    const size = result.width && result.height ? `#${result.width}x${result.height}` : ''
    return res.json({ url: result.secure_url + size, width: result.width, height: result.height })
  }
  const doc = await StoredFile.create({ name: String(req.file.originalname).slice(0, 200), mime, data: req.file.buffer })
  const size = imageSize(req.file.buffer, mime)
  res.json({ url: `/api/files/${doc.id}${size ? `#${size.width}x${size.height}` : ''}`, ...size })
})

files.get('/files/:id', async (req, res) => {
  const doc = isValidObjectId(req.params.id) && (await StoredFile.findById(req.params.id))
  if (!doc) return res.status(404).end()
  res.set({ 'Content-Type': doc.mime, 'Cache-Control': 'public, max-age=31536000, immutable', 'Cross-Origin-Resource-Policy': 'cross-origin', 'X-Content-Type-Options': 'nosniff' })
  if (doc.mime.startsWith('image/')) res.set('Content-Security-Policy', "default-src 'none'; sandbox")
  res.send(doc.data)
})
