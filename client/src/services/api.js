// Empty in development (Vite forwards /api) and when the server also hosts the site.
export const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

let accessToken = null
export const setToken = (token) => (accessToken = token)

// Same-origin /api is tried first so a host rewrite can skip a second DNS/TLS hop.
// A static host that answers with HTML is treated as unreachable and the remote API is used.
let chosenBase = API_BASE ? null : ''

const needsCookies = (path) => path.startsWith('/auth') || path.startsWith('/admin')

async function sendFrom(base, path, { method = 'GET', body, signal, headers, allow304 } = {}) {
  const form = body instanceof FormData
  const res = await fetch(`${base}/api${path}`, {
    method,
    signal,
    credentials: needsCookies(path) ? 'include' : 'same-origin',
    headers: {
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      ...(body && !form && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    body: form ? body : body && JSON.stringify(body),
  })
  if (allow304 && res.status === 304) return { notModified: true, etag: res.headers.get('etag') }
  const json = res.headers.get('content-type')?.includes('json')
  const data = json ? await res.json() : null
  if (!json) throw Object.assign(new Error('The server is not reachable.'), { unreachable: true, status: res.status })
  if (!res.ok || data === null) throw Object.assign(new Error(data?.error ?? 'The server is not reachable.'), { status: res.status })
  return allow304 ? { data, etag: res.headers.get('etag') } : data
}

async function send(path, options = {}) {
  const bases = chosenBase !== null ? [chosenBase] : ['', API_BASE]
  let last
  for (const base of bases) {
    try {
      const data = await sendFrom(base, path, options)
      chosenBase = base
      return data
    } catch (error) {
      last = error
      if (error.status && !error.unreachable) throw error
    }
  }
  throw last
}

let refreshing = null
export const refresh = () =>
  (refreshing ??= send('/auth/refresh', { method: 'POST' })
    .then((data) => (setToken(data.accessToken), data))
    .finally(() => (refreshing = null)))

// An expired sign-in is renewed once, then the request is repeated.
export async function api(path, options) {
  try {
    return await send(path, options)
  } catch (error) {
    if (error.status !== 401 || path.startsWith('/auth/log')) throw error
    await refresh()
    return send(path, options)
  }
}

export const apiAllow304 = (path, options) => send(path, { ...options, allow304: true })
