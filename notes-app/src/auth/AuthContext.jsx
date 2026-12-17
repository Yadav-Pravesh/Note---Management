import { useEffect, useState } from 'react'
import { AuthContext } from './authContext.js'
import { getCurrentUser, login as loginRequest, register as registerRequest, saveProfile as saveProfileRequest } from '../services/notesApi.js'

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('notes-token'))
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(token))

  useEffect(() => {
    if (!token) return undefined
    let active = true
    getCurrentUser()
      .then((currentUser) => { if (active) setUser(currentUser) })
      .catch(() => {
        localStorage.removeItem('notes-token')
        if (active) {
          setToken(null)
          setUser(null)
        }
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [token])

  function saveSession(session) {
    localStorage.setItem('notes-token', session.token)
    setToken(session.token)
    setUser(session.user)
  }

  async function signIn(credentials) {
    saveSession(await loginRequest(credentials))
  }

  async function signUp(credentials) {
    saveSession(await registerRequest(credentials))
  }

  async function updateProfile(profile) {
    const updatedUser = await saveProfileRequest(profile)
    setUser(updatedUser)
    return updatedUser
  }

  function signOut() {
    localStorage.removeItem('notes-token')
    setToken(null)
    setUser(null)
  }

  const value = { user, loading, signIn, signUp, signOut, updateProfile }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
