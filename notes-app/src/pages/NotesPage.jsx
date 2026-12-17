import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import NoteCard from '../components/NoteCard.jsx'
import NotesHeader from '../components/NotesHeader.jsx'

function NoteSkeletons() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Loading notes">
      {[0, 1, 2].map((item) => <div key={item} className="h-60 animate-pulse rounded-[1.4rem] bg-slate-200/70" />)}
    </div>
  )
}

export default function NotesPage({ notes, loading, error, loadFailed, onRetry, onDelete, onTogglePin, onDuplicate, onExport, onImport }) {
  const [search, setSearch] = useState('')
  const [pinnedOnly, setPinnedOnly] = useState(false)
  const [sortBy, setSortBy] = useState('updated')
  const [category, setCategory] = useState('all')
  const searchInputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    function handleShortcut(event) {
      const editingText = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'n') {
        event.preventDefault()
        navigate('/notes/new')
      } else if (event.key === '/' && !editingText) {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [navigate])

  const filteredNotes = useMemo(() => {
    const term = search.trim().toLowerCase()
    return notes
      .filter((note) => !pinnedOnly || note.is_pinned)
      .filter((note) => category === 'all' || (note.category || 'personal') === category)
      .filter((note) => !term || `${note.title} ${note.content}`.toLowerCase().includes(term))
      .sort((a, b) => {
        if (!pinnedOnly && Boolean(a.is_pinned) !== Boolean(b.is_pinned)) return Number(b.is_pinned) - Number(a.is_pinned)
        if (sortBy === 'title') return a.title.localeCompare(b.title)
        if (sortBy === 'created') return new Date(a.created_at) - new Date(b.created_at)
        return new Date(b.updated_at) - new Date(a.updated_at)
      })
  }, [notes, pinnedOnly, category, search, sortBy])

  const isSearching = search.trim().length > 0

  return (
    <>
      <NotesHeader
        count={notes.length}
        search={search}
        onSearchChange={setSearch}
        searchInputRef={searchInputRef}
        onCreate={() => navigate('/notes/new')}
        resultCount={filteredNotes.length}
        pinnedOnly={pinnedOnly}
        onPinnedToggle={() => setPinnedOnly((value) => !value)}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onExport={onExport}
        onImport={onImport}
        category={category}
        onCategoryChange={setCategory}
      />

      {error && (
        <div className="mb-6 flex items-start justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">
          <span>{error}{loadFailed ? ' Start the backend, then try again.' : ''}</span>
          <div className="flex shrink-0 items-center gap-3">
            {loadFailed && <button className="font-bold underline" type="button" onClick={onRetry}>Try again</button>}
          </div>
        </div>
      )}

      {loading ? <NoteSkeletons /> : filteredNotes.length ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Notes">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={(selected) => navigate(`/notes/${encodeURIComponent(selected.id)}`)}
              onDelete={onDelete}
              onTogglePin={onTogglePin}
              onDuplicate={onDuplicate}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          isSearching={isSearching}
          isPinnedOnly={pinnedOnly}
          isCategoryFiltered={category !== 'all'}
          onCreate={() => navigate('/notes/new')}
          onClearSearch={() => setSearch('')}
          onShowAll={() => { setPinnedOnly(false); setCategory('all') }}
        />
      )}

      <footer className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span>{notes.length ? `${notes.length} ${notes.length === 1 ? 'note' : 'notes'} in your space` : 'Your notes are private to this app.'}</span>
        <span>Press <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5">/</kbd> to search · <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5">Ctrl+N</kbd> for a note</span>
      </footer>
    </>
  )
}
