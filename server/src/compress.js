import { brotliCompress, constants, gzip } from 'node:zlib'

const COMPRESSIBLE = /^(text\/|application\/(json|javascript|xml)|image\/svg)/

export function encodingFor(req) {
  const accept = req.headers['accept-encoding'] ?? ''
  if (/\bbr\b/.test(accept)) return 'br'
  if (/\bgzip\b/.test(accept)) return 'gzip'
  return null
}

export function compressBody(body, encoding) {
  return new Promise((resolve, reject) => {
    const done = (error, out) => (error ? reject(error) : resolve(out))
    if (encoding === 'br') brotliCompress(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }, done)
    else gzip(body, { level: 6 }, done)
  })
}

// Compresses text responses sent with res.send or res.json.
export function compression(req, res, next) {
  const send = res.send.bind(res)
  res.send = (body) => {
    const encoding = encodingFor(req)
    if (typeof body !== 'string' || body.length < 1024 || !encoding || req.method === 'HEAD' || res.get('Content-Encoding')) return send(body)
    if (!res.get('Content-Type')) res.type('html')
    if (!COMPRESSIBLE.test(res.get('Content-Type'))) return send(body)
    compressBody(body, encoding).then((out) => {
      res.set('Content-Encoding', encoding).vary('Accept-Encoding')
      send(out)
    }, () => send(body))
    return res
  }
  next()
}
