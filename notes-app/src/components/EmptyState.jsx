import Icon from './Icon.jsx'

export default function EmptyState({ isSearching, isPinnedOnly, isCategoryFiltered, onCreate, onClearSearch, onShowAll }) {
  const isFiltered = isSearching || isPinnedOnly || isCategoryFiltered
  return (
    <section className="empty-state flex min-h-[390px] flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-slate-300 bg-white/70 px-6 text-center">
      <span className="mb-5 grid h-16 w-16 place-items-center rounded-[1.4rem] bg-indigo-50 text-indigo-600">
        <Icon name={isSearching ? 'search' : isPinnedOnly ? 'pin' : isCategoryFiltered ? 'note' : 'note'} className="h-7 w-7" />
      </span>
      <h2 className="text-xl font-bold tracking-tight">{isSearching ? 'No notes found' : isPinnedOnly ? 'No pinned notes yet' : isCategoryFiltered ? 'No notes in this category' : 'A fresh page.'}</h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {isSearching ? 'Try another word, or clear your search.' : isPinnedOnly ? 'Pin a note to keep it easy to find here.' : isCategoryFiltered ? 'Choose another category or show all notes.' : 'Start with one idea, a reminder, or anything you want to remember.'}
      </p>
      {isFiltered ? (
        <button className="secondary-button mt-5" type="button" onClick={isSearching ? onClearSearch : onShowAll}>{isSearching ? 'Clear search' : 'Show all notes'}</button>
      ) : (
        <button className="primary-button mt-6" type="button" onClick={onCreate}><Icon name="plus" className="h-4 w-4" /> Create your first note</button>
      )}
    </section>
  )
}
