/**
 * Tiny fetch wrapper around the Laravel backend content API.
 *
 * The base URL defaults to the Laravel dev server. Override it for other
 * environments with the `VITE_API_URL` env var (e.g. a production domain).
 *
 * Auth is a simple password check: after a successful login the panel stores
 * the password and sends it as the `X-Admin-Password` header on each request.
 */

const PASSWORD_KEY = 'shivam_admin_password'
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export const getPassword = () => localStorage.getItem(PASSWORD_KEY)
export const setPassword = (password) => localStorage.setItem(PASSWORD_KEY, password)
export const clearPassword = () => localStorage.removeItem(PASSWORD_KEY)
export const isAuthenticated = () => Boolean(getPassword())

async function request(path, options = {}) {
  const headers = { ...(options.headers || {}) }
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'

  const password = getPassword()
  if (password) headers['X-Admin-Password'] = password

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data
}

export const api = {
  getContent: () => request('/content'),
  login: (password) => request('/auth/login', { method: 'POST', body: { password } }),
  updateSection: (section, data) => request(`/content/${section}`, { method: 'PUT', body: data }),
  addItem: (section, data) => request(`/content/${section}`, { method: 'POST', body: data }),
  updateItem: (section, id, data) =>
    request(`/content/${section}/${encodeURIComponent(id)}`, { method: 'PUT', body: data }),
  deleteItem: (section, id) =>
    request(`/content/${section}/${encodeURIComponent(id)}`, { method: 'DELETE' }),
}
