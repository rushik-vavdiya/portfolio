// Empty in development (Vite forwards /api) and when the server also hosts the site.
export const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

let accessToken = null
export const setToken = (token) => (accessToken = token)

async function send(path, { method = 'GET', body, signal } = {}) {
  const form = body instanceof FormData
  const res = await fetch(`${API_BASE}/api${path}`, {
    method,
    signal,
    credentials: 'include',
    headers: {
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      ...(body && !form && { 'Content-Type': 'application/json' }),
    },
    body: form ? body : body && JSON.stringify(body),
  })
  const data = res.headers.get('content-type')?.includes('json') ? await res.json() : null
  if (!res.ok || data === null) throw Object.assign(new Error(data?.error ?? 'The server is not reachable.'), { status: res.status })
  return data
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
