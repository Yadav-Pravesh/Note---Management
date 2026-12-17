import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import NoteEditor from '../components/NoteEditor.jsx'
import { createNote, getNote, updateNote } from '../services/notesApi.js'

export default function NoteEditorPage({ noteId: routeNoteId, onSaved }) {
  const { noteId: paramNoteId } = useParams()
  const noteId = routeNoteId ?? paramNoteId
  const navigate = useNavigate()
  const isNew = noteId === 'new'
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(!isNew)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (isNew) return undefined
    let active = true
    getNote(noteId)
      .then((loadedNote) => { if (active) setNote(loadedNote) })
      .catch((loadError) => {
        if (!active) return
        setError(loadError.status === 404
          ? 'This note may have been deleted or belongs to another account. Return to your notes and open an available note.'
          : loadError.message)
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [isNew, noteId])

  async function save(values) {
    setSaving(true)
    try {
      const saved = isNew ? await createNote(values) : await updateNote(noteId, values)
      onSaved(saved)
      navigate('/', { replace: true })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="rounded-2xl bg-white p-8 text-sm text-slate-500">Loading note…</div>
  if (error) {
    return (
      <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6" role="alert">
        <h1 className="font-bold text-rose-800">Could not open this note</h1>
        <p className="mt-2 text-sm text-rose-700">{error}</p>
        <button className="secondary-button mt-4" type="button" onClick={() => navigate('/')}>Back to notes</button>
      </section>
    )
  }

  return <NoteEditor note={note} onClose={() => navigate('/')} onSave={save} saving={saving} />
}
