/**
 * Tiny fetch wrapper around the Laravel backend content API.
 *
 * The base URL defaults to the Laravel dev server. Override it for other
 * environments with the `VITE_API_URL` env var (e.g. a production domain).
 *
 * Auth is handled by the Laravel backend: /auth/login returns a signed token
 * which is stored locally and sent as the `X-Admin-Token` header.
 */

const TOKEN_KEY = 'shivam_admin_token'
const USER_KEY = 'shivam_admin_user'
// In a production build the SPA and API share one origin, so `/api` works on
// any domain without extra configuration. Only local dev needs the port.
const BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? '/api' : 'http://localhost:8000/api')

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

export const getAdminUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const setAdminUser = (user) =>
  localStorage.setItem(
    USER_KEY,
    JSON.stringify({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
    }),
  )

export const clearAdminUser = () => localStorage.removeItem(USER_KEY)

export const isAuthenticated = () => Boolean(getToken())

function clearSession() {
  clearToken()
  clearAdminUser()
  // Let the panel switch back to the login screen instead of staying in a
  // half-authenticated state after a token expires or is invalidated.
  window.dispatchEvent(new Event('shivam:admin-session-expired'))
}

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) }
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'

  const token = getToken()
  if (token) headers['X-Admin-Token'] = token

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    // An expired/invalid token must not leave the panel in a logged-in state.
    if (res.status === 401 && token) clearSession()
    throw new Error(data.error || `Request failed (${res.status})`)
  }

  return data
}

export const api = {
  getContent: () => request('/content'),

  listAdmins: () => request('/admins'),
  me: () => request('/auth/me'),
  createAdmin: (data) => request('/admins', { method: 'POST', body: data }),
  updateAdmin: (id, data) => request(`/admins/${id}`, { method: 'PUT', body: data }),
  deleteAdmin: (id) => request(`/admins/${id}`, { method: 'DELETE' }),

  login: async (identifier, password) => {
    const data = await request('/auth/login', { method: 'POST', body: { email: identifier, password } })
    setToken(data.token)
    setAdminUser(data.user)
    return data
  },

  updateSection: (section, data) => request(`/content/${section}`, { method: 'PUT', body: data }),
  addItem: (section, data) => request(`/content/${section}`, { method: 'POST', body: data }),
  updateItem: (section, id, data) =>
    request(`/content/${section}/${encodeURIComponent(id)}`, { method: 'PUT', body: data }),
  deleteItem: (section, id) =>
    request(`/content/${section}/${encodeURIComponent(id)}`, { method: 'DELETE' }),
}
