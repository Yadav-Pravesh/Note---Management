const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(localStorage.getItem('notes-token') ? { Authorization: `Bearer ${localStorage.getItem('notes-token')}` } : {}),
        ...options.headers,
      },
    })
  } catch {
    throw new Error('Could not reach the notes API. Make sure the backend is running.')
  }

  if (response.status === 204) return null
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(data.error || 'The request could not be completed.')
    error.status = response.status
    throw error
  }
  return data
}

export const getHealth = () => request('/health')
export const getNotes = () => request('/notes')
export const getNote = (id) => request(`/notes/${encodeURIComponent(id)}`)
export const register = (credentials) => request('/auth/register', { method: 'POST', body: JSON.stringify(credentials) })
export const login = (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) })
export const getCurrentUser = () => request('/auth/me')
export const saveProfile = (profile) => request('/auth/me', { method: 'PATCH', body: JSON.stringify(profile) })

export const createNote = (note) => request('/notes', {
  method: 'POST',
  body: JSON.stringify(note),
})

export const updateNote = (id, note) => request(`/notes/${encodeURIComponent(id)}`, {
  method: 'PUT',
  body: JSON.stringify(note),
})

export const deleteNote = (id) => request(`/notes/${encodeURIComponent(id)}`, {
  method: 'DELETE',
})
