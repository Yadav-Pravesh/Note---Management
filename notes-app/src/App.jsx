import { useEffect, useRef, useState } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useOutletContext } from 'react-router-dom'
import AuthProvider from './auth/AuthContext.jsx'
import { useAuth } from './auth/authContext.js'
import { ThemeProvider } from './theme/ThemeContext.jsx'
import { useTheme } from './theme/useTheme.js'
import NotesSidebar from './components/NotesSidebar.jsx'
import Toast from './components/Toast.jsx'
import AuthPage from './pages/AuthPage.jsx'
import NoteEditorPage from './pages/NoteEditorPage.jsx'
import NotesPage from './pages/NotesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import { createNote, deleteNote, getHealth, getNotes, updateNote } from './services/notesApi.js'

function RequireAuth() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div className="grid min-h-screen place-items-center text-sm text-slate-500">Checking your account…</div>
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}

function AuthenticatedLayout() {
  const { user, signOut, updateProfile } = useAuth()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadFailed, setLoadFailed] = useState(false)
  const [reloadCount, setReloadCount] = useState(0)
  const [error, setError] = useState('')
  const [storage, setStorage] = useState('checking')
  const [toast, setToast] = useState('')
  const importInput = useRef(null)

  useEffect(() => {
    let active = true
    Promise.all([getHealth(), getNotes()])
      .then(([health, savedNotes]) => {
        if (!active) return
        setStorage(health.storage)
        setNotes(savedNotes)
        setLoadFailed(false)
        setError('')
      })
      .catch((loadError) => {
        if (!active) return
        setError(loadError.message)
        setLoadFailed(true)
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [reloadCount])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  function retryLoad() {
    setLoading(true)
    setError('')
    setReloadCount((count) => count + 1)
  }

  function saveToState(saved) {
    setNotes((current) => [saved, ...current.filter((note) => note.id !== saved.id)])
    setToast('Note saved.')
  }

  async function removeNote(note) {
    if (!window.confirm(`Delete “${note.title}”? This cannot be undone.`)) return
    try {
      await deleteNote(note.id)
      setNotes((current) => current.filter((item) => item.id !== note.id))
      setToast('Note deleted.')
      setError('')
    } catch (deleteError) {
      setError(deleteError.message)
    }
  }

  async function togglePin(note) {
    try {
      const saved = await updateNote(note.id, {
        title: note.title,
        content: note.content,
        color: note.color || 'yellow',
        category: note.category || 'personal',
        is_pinned: !note.is_pinned,
      })
      setNotes((current) => current.map((item) => item.id === saved.id ? saved : item))
      setToast(saved.is_pinned ? 'Note pinned.' : 'Note unpinned.')
      setError('')
    } catch (pinError) {
      setError(pinError.message)
    }
  }

  async function duplicateNote(note) {
    try {
      const copy = await createNote({
        title: `${note.title} (copy)`.slice(0, 180),
        content: note.content,
        color: note.color || 'yellow',
        category: note.category || 'personal',
        is_pinned: false,
      })
      setNotes((current) => [copy, ...current])
      setToast('Note duplicated.')
      setError('')
    } catch (duplicateError) {
      setError(duplicateError.message)
    }
  }

  function exportNotes() {
    const file = new Blob([JSON.stringify(notes, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = `thoughtful-notes-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
    setToast('Notes exported as JSON.')
  }

  async function importNotes(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const backup = JSON.parse(await file.text())
      if (!Array.isArray(backup)) throw new Error('This file is not a notes JSON backup.')
      const imported = []
      let skipped = 0
      for (const item of backup) {
        if (!item || typeof item.title !== 'string' || !item.title.trim()) {
          skipped += 1
          continue
        }
        try {
          imported.push(await createNote({
            title: item.title.trim().slice(0, 180),
            content: typeof item.content === 'string' ? item.content : '',
            color: ['yellow', 'blue', 'pink', 'green', 'purple', 'orange'].includes(item.color) ? item.color : 'yellow',
            category: ['personal', 'work', 'study', 'ideas'].includes(item.category) ? item.category : 'personal',
            is_pinned: item.is_pinned === true,
          }))
        } catch {
          skipped += 1
        }
      }
      setNotes((current) => [...imported, ...current])
      setToast(`Imported ${imported.length} ${imported.length === 1 ? 'note' : 'notes'}${skipped ? `; skipped ${skipped}` : ''}.`)
      setError('')
    } catch (importError) {
      setError(importError.message || 'Could not read that JSON file.')
    }
  }

  const outletContext = {
    notes, loading, error, loadFailed, storage,
    user,
    notesCount: notes.length,
    onRetry: retryLoad,
    onSaved: saveToState,
    onDelete: removeNote,
    onTogglePin: togglePin,
    onDuplicate: duplicateNote,
    onExport: exportNotes,
    onImport: () => importInput.current?.click(),
    onProfileSave: async (profile) => {
      const savedUser = await updateProfile(profile)
      setToast('Profile updated.')
      return savedUser
    },
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <NotesSidebar count={notes.length} storage={storage} user={user} onLogout={signOut} />
        <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 sm:py-9 lg:px-12 lg:py-11">
          <Outlet context={outletContext} />
          <input ref={importInput} className="hidden" type="file" accept="application/json,.json" onChange={importNotes} aria-label="Import notes JSON backup" />
        </main>
      </div>
      <Toast message={toast} />
    </div>
  )
}

function NotesRoute() {
  return <NotesPage {...useOutletContext()} />
}

function EditorRoute({ noteId: routeNoteId }) {
  const { onSaved } = useOutletContext()
  return <NoteEditorPage noteId={routeNoteId} onSaved={onSaved} />
}

function SettingsRoute() {
  const { storage } = useOutletContext()
  const { theme, setTheme } = useTheme()
  return <SettingsPage storage={storage} theme={theme} onThemeChange={setTheme} />
}

function ProfileRoute() {
  const { user, notesCount, storage, onProfileSave } = useOutletContext()
  return <ProfilePage user={user} notesCount={notesCount} storage={storage} onSave={onProfileSave} />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route element={<RequireAuth />}>
        <Route path="/" element={<AuthenticatedLayout />}>
          <Route index element={<NotesRoute />} />
          <Route path="notes/new" element={<EditorRoute noteId="new" />} />
          <Route path="notes/:noteId" element={<EditorRoute />} />
          <Route path="settings" element={<SettingsRoute />} />
          <Route path="profile" element={<ProfileRoute />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default function App() {
  return <AuthProvider><ThemeProvider><AppRoutes /></ThemeProvider></AuthProvider>
}
