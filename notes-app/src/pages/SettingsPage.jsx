import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function SettingsPage({ storage, theme, onThemeChange }) {
  const storageLabel = storage === 'mysql' ? 'MySQL database' : storage === 'local-json' ? 'Local JSON file' : 'Checking connection…'
  return (
    <section className="mx-auto max-w-3xl">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Preferences</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Settings</h1>
      <div className="mt-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900">Appearance</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Choose how Thoughtful looks on this device.</p>
        <div className="mt-4 inline-flex rounded-2xl bg-slate-100 p-1" role="group" aria-label="Choose theme">
          <button className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${theme === 'light' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`} type="button" aria-pressed={theme === 'light'} onClick={() => onThemeChange('light')}>
            <span className="mr-2" aria-hidden="true">☀</span>Light
          </button>
          <button className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${theme === 'dark' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`} type="button" aria-pressed={theme === 'dark'} onClick={() => onThemeChange('dark')}>
            <span className="mr-2" aria-hidden="true">☾</span>Dark
          </button>
        </div>
      </div>
      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900">Note storage</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Notes are currently saved in a {storageLabel.toLowerCase()}.</p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> {storageLabel}
        </div>
        <p className="mt-5 text-xs leading-5 text-slate-400">Use the backend README to configure MySQL. Export a JSON backup from the notes page before changing storage.</p>
      </div>
      <Link className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-900" to="/">
        <Icon name="arrow" className="h-4 w-4 rotate-[-135deg]" /> Back to all notes
      </Link>
    </section>
  )
}
