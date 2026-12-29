const TOKEN_KEY = 'dcg_token'

export function saveSession(result) {
  localStorage.setItem(TOKEN_KEY, result.token)
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export async function api(path, { method = 'GET', body, form } = {}) {
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let payload
  if (form) {
    payload = form
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const res = await fetch(path, { method, headers, body: payload })
  const text = await res.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = { detail: text }
    }
  }

  if (!res.ok) {
    let message = 'Request failed'
    if (typeof data?.detail === 'string') message = data.detail
    else if (Array.isArray(data?.detail)) message = data.detail.map((item) => item.msg).join(', ')
    const error = new Error(message)
    error.status = res.status
    throw error
  }
  return data
}

export async function getSession() {
  if (!getToken()) return null
  try {
    return await api('/api/auth/me')
  } catch {
    clearSession()
    return null
  }
}
