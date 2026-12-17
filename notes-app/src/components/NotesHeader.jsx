import Icon from './Icon.jsx'

export default function NotesHeader({ count, search, onSearchChange, searchInputRef, onCreate, resultCount, pinnedOnly, onPinnedToggle, sortBy, onSortChange, onExport, onImport, category, onCategoryChange }) {
  return (
    <>
      <header className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 lg:hidden">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white"><Icon name="spark" className="h-4 w-4" /></span>
          <span className="font-extrabold tracking-tight">thoughtful<span className="text-indigo-600">.</span></span>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Your personal space</p>
          <h1 className="text-3xl font-extrabold tracking-[-0.055em] sm:text-4xl">All notes <span className="text-slate-300">({count})</span></h1>
          <p className="mt-2 text-sm text-slate-500">Keep the little things you don’t want to forget.</p>
        </div>
        <button className="primary-button self-start sm:self-auto" type="button" onClick={onCreate}>
          <Icon name="plus" className="h-[18px] w-[18px]" /> New note
        </button>
      </header>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
          <input
            className="search-input"
            ref={searchInputRef}
            type="search"
            aria-label="Search notes"
            placeholder="Search your notes..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
        <p className="text-xs font-medium text-slate-400">{resultCount} {resultCount === 1 ? 'note' : 'notes'} shown</p>
      </div>
      <div className="mb-7 flex flex-wrap items-center gap-2">
        <button className={`secondary-button !min-h-9 !rounded-full !px-4 text-xs ${pinnedOnly ? '!border-indigo-200 !bg-indigo-50 !text-indigo-700' : ''}`} type="button" onClick={onPinnedToggle} aria-pressed={pinnedOnly}>
          <Icon name="pin" className="mr-1 h-3.5 w-3.5" /> Pinned
        </button>
        <label className="sr-only" htmlFor="note-sort">Sort notes</label>
        <select id="note-sort" className="h-9 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 outline-none focus:border-indigo-400" value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
          <option value="updated">Recently updated</option>
          <option value="created">Oldest first</option>
          <option value="title">Title A–Z</option>
        </select>
        <label className="sr-only" htmlFor="category-filter">Filter by category</label>
        <select id="category-filter" className="h-9 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 outline-none focus:border-indigo-400" value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">All categories</option>
          <option value="personal">Personal</option>
          <option value="work">Work</option>
          <option value="study">Study</option>
          <option value="ideas">Ideas</option>
        </select>
        <button className="secondary-button !min-h-9 !rounded-full !px-4 text-xs" type="button" onClick={onExport}>
          <Icon name="download" className="mr-1 h-3.5 w-3.5" /> Export JSON
        </button>
        <button className="secondary-button !min-h-9 !rounded-full !px-4 text-xs" type="button" onClick={onImport}>
          Import JSON
        </button>
        <span className="hidden text-[11px] text-slate-400 md:inline">Ctrl+N new note · / search</span>
      </div>
    </>
  )
}
