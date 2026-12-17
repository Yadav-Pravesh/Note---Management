import { useState } from 'react'
import Icon from '../components/Icon.jsx'

export default function ProfilePage({ user, notesCount, storage, onSave }) {
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSaved(false)
    try {
      await onSave({ name, email })
      setSaved(true)
    } catch (saveError) {
      setError(saveError.message)
    } finally {
      setSaving(false)
    }
  }

  const memberSince = user?.created_at
    ? new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(new Date(user.created_at))
    : 'Recently'

  return (
    <section className="mx-auto max-w-4xl">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Your account</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">My profile</h1>
      <p className="mt-2 text-sm text-slate-500">Manage your account details and see your notes at a glance.</p>

      <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_280px]">
        <form className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8" onSubmit={submit}>
          <div className="mb-7 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-100 text-xl font-extrabold uppercase text-indigo-700">{(name || email).slice(0, 1) || 'U'}</span>
            <div>
              <h2 className="font-bold text-slate-900">Profile details</h2>
              <p className="mt-1 text-xs text-slate-500">Member since {memberSince}</p>
            </div>
          </div>

          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Name</span>
              <input className="form-input" type="text" autoComplete="name" required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
              <input className="form-input" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
          </div>

          {error && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">{error}</p>}
          {saved && <p className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700" role="status">Profile updated.</p>}
          <button className="primary-button mt-6" type="submit" disabled={saving}>
            <Icon name="check" className="h-4 w-4" /> {saving ? 'Saving…' : 'Save profile'}
          </button>
        </form>

        <aside className="rounded-3xl bg-[#edeaff] p-6 sm:p-7">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-indigo-600"><Icon name="note" /></span>
          <p className="mt-8 text-sm font-semibold text-slate-600">Notes in your account</p>
          <p className="mt-1 text-5xl font-extrabold tracking-tight text-slate-900">{notesCount}</p>
          <p className="mt-5 text-xs leading-5 text-slate-500">Your notes are saved to {storage === 'mysql' ? 'your MySQL database' : 'this app’s local storage'} and stay linked to your account.</p>
        </aside>
      </div>
    </section>
  )
}
