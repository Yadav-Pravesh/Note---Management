import Icon from './Icon.jsx'
import formatDate from '../utils/formatDate.js'

const noteColors = {
  yellow: 'bg-[#fef3c7]',
  blue: 'bg-[#dbeafe]',
  pink: 'bg-[#fce7f3]',
  green: 'bg-[#dcfce7]',
  purple: 'bg-[#ede9fe]',
  orange: 'bg-[#ffedd5]',
}

export default function NoteCard({ note, onEdit, onDelete, onTogglePin, onDuplicate }) {
  return (
    <article className={`note-card group relative flex min-h-60 flex-col rounded-[1.4rem] p-5 sm:p-6 ${noteColors[note.color] || noteColors.yellow}`}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <span className="rounded-full bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600">{note.category || 'personal'}{note.is_pinned ? ' · pinned' : ''}</span>
        <div className="flex gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          <button className="icon-button" type="button" onClick={() => onDuplicate(note)} aria-label={`Duplicate ${note.title}`}>
            <Icon name="copy" className="h-4 w-4" />
          </button>
          <button className={`icon-button ${note.is_pinned ? 'text-indigo-700' : ''}`} type="button" onClick={() => onTogglePin(note)} aria-label={note.is_pinned ? `Unpin ${note.title}` : `Pin ${note.title}`}>
            <Icon name="pin" className="h-4 w-4" />
          </button>
          <button className="icon-button" type="button" onClick={() => onEdit(note)} aria-label={`Edit ${note.title}`}>
            <Icon name="edit" className="h-4 w-4" />
          </button>
          <button className="icon-button text-rose-700 hover:bg-rose-100" type="button" onClick={() => onDelete(note)} aria-label={`Delete ${note.title}`}>
            <Icon name="trash" className="h-4 w-4" />
          </button>
        </div>
      </div>
      <button className="flex flex-1 flex-col text-left" type="button" onClick={() => onEdit(note)}>
        <h2 className="mb-3 line-clamp-2 text-lg font-bold leading-snug tracking-[-0.03em] text-slate-900">{note.title}</h2>
        <p className="line-clamp-5 whitespace-pre-wrap text-sm leading-6 text-slate-700/90">{note.content || 'No extra details yet.'}</p>
      </button>
      <div className="mt-6 flex items-center justify-between border-t border-slate-900/10 pt-4 text-xs text-slate-600">
        <span>Updated {formatDate(note.updated_at)}</span>
        <Icon name="arrow" className="h-4 w-4 opacity-0 transition group-hover:opacity-70" />
      </div>
    </article>
  )
}
