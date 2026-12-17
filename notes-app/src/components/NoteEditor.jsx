import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const colors = [
  { id: 'yellow', label: 'Yellow', className: 'bg-amber-200' },
  { id: 'blue', label: 'Blue', className: 'bg-blue-200' },
  { id: 'pink', label: 'Pink', className: 'bg-pink-200' },
  { id: 'green', label: 'Green', className: 'bg-green-200' },
  { id: 'purple', label: 'Purple', className: 'bg-violet-200' },
  { id: 'orange', label: 'Orange', className: 'bg-orange-200' },
]
const categories = ['personal', 'work', 'study', 'ideas']

export default function NoteEditor({ note, onClose, onSave, saving }) {
  const [title, setTitle] = useState(note?.title || '')
  const [content, setContent] = useState(note?.content || '')
  const [color, setColor] = useState(note?.color || 'yellow')
  const [isPinned, setIsPinned] = useState(Boolean(note?.is_pinned))
  const [category, setCategory] = useState(note?.category || 'personal')
  const [error, setError] = useState('')

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  async function submit(event) {
    event.preventDefault()
    if (!title.trim()) {
      setError('Give your note a title first.')
      return
    }
    setError('')
    try {
      await onSave({ title: title.trim(), content: content.trim(), color, is_pinned: isPinned, category })
    } catch (saveError) {
      setError(saveError.message)
    }
  }

  return (
    <section className="mx-auto w-full max-w-3xl">
      <form
        className="dialog-enter flex max-h-[calc(100vh-4rem)] flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm"
        onSubmit={submit}
        aria-labelledby="note-editor-title"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 sm:px-8">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">{note ? 'Edit note' : 'New note'}</p>
            <h2 id="note-editor-title" className="text-xl font-bold tracking-tight text-slate-900">{note ? 'Make it even better.' : 'Get it out of your head.'}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close editor"><Icon name="close" /></button>
        </div>
        <div className="space-y-5 overflow-y-auto px-6 py-6 sm:px-8">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Title</span>
            <input autoFocus maxLength={180} className="form-input text-lg font-semibold" placeholder="A thought worth keeping..." value={title} onChange={(event) => setTitle(event.target.value)} />
          </label>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-700">Note color</legend>
            <div className="flex flex-wrap gap-2">
              {colors.map((option) => (
                <button
                  key={option.id}
                  className={`h-8 w-8 rounded-full ${option.className} ${color === option.id ? 'ring-2 ring-indigo-600 ring-offset-2' : ''}`}
                  type="button"
                  aria-label={`Choose ${option.label}`}
                  aria-pressed={color === option.id}
                  onClick={() => setColor(option.id)}
                />
              ))}
            </div>
          </fieldset>
          <label className="block max-w-xs">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Category</span>
            <select className="form-input" value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}
            </select>
          </label>
          <label className="flex w-fit cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input className="h-4 w-4 accent-indigo-600" type="checkbox" checked={isPinned} onChange={(event) => setIsPinned(event.target.checked)} />
            Pin this note
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Your note</span>
            <textarea className="form-input min-h-52 resize-y leading-7" maxLength={100000} placeholder="Write whatever is on your mind..." value={content} onChange={(event) => setContent(event.target.value)} />
          </label>
          {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">{error}</p>}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-6 py-5 sm:px-8">
          <span className="hidden text-xs text-slate-400 sm:block">{content.length.toLocaleString()} characters</span>
          <div className="ml-auto flex gap-2">
            <button className="secondary-button" type="button" onClick={onClose}>Cancel</button>
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? 'Saving…' : <><Icon name="check" className="h-4 w-4" /> {note ? 'Save changes' : 'Save note'}</>}
            </button>
          </div>
        </div>
      </form>
    </section>
  )
}
