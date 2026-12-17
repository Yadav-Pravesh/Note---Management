import Icon from './Icon.jsx'
import { NavLink } from 'react-router-dom'

export default function NotesSidebar({ count, storage, user, onLogout }) {
  const storageName = storage === 'mysql' ? 'MySQL' : storage === 'local-json' ? 'Local file' : 'Connecting…'

  return (
    <aside className="hidden w-[250px] shrink-0 flex-col border-r border-slate-200/80 bg-white px-6 py-7 lg:flex">
      <a className="mb-14 flex items-center gap-3" href="#top" aria-label="Thoughtful home">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200"><Icon name="spark" /></span>
        <span className="text-lg font-extrabold tracking-[-0.05em]">thoughtful<span className="text-indigo-600">.</span></span>
      </a>
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>
      <nav className="space-y-1" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-50'}`}>
          <Icon name="note" className="h-[18px] w-[18px]" /> All notes
          <span className="ml-auto rounded-lg bg-white px-2 py-0.5 text-xs text-indigo-600">{count}</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-50'}`}>
          <Icon name="settings" className="h-[18px] w-[18px]" /> Settings
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-50'}`}>
          <Icon name="user" className="h-[18px] w-[18px]" /> My profile
        </NavLink>
      </nav>
      <div className="mt-auto rounded-2xl bg-[#f5f3ff] p-4">
        <span className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-white text-indigo-600"><Icon name="spark" className="h-4 w-4" /></span>
        <p className="text-sm font-bold text-slate-800">A little space to think.</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">Capture ideas now. Find them whenever you need.</p>
      </div>
      <div className="mt-5 flex min-w-0 items-center gap-3 border-t border-slate-100 pt-5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-indigo-100 text-xs font-bold uppercase text-indigo-700">{(user?.name || user?.email)?.slice(0, 1) || 'U'}</span>
        <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-600" title={user?.name || user?.email}>{user?.name || user?.email}</span>
        <button className="icon-button" type="button" onClick={onLogout} aria-label="Sign out" title="Sign out"><Icon name="logout" className="h-4 w-4" /></button>
      </div>
      <p className="mt-5 px-1 text-[10px] text-slate-400">Storage: {storageName}</p>
    </aside>
  )
}
