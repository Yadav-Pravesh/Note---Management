import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[55vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">404</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">This page is missing.</h1>
      <p className="mt-2 text-sm text-slate-500">That address does not match a notes page.</p>
      <Link className="primary-button mt-6" to="/">Back to notes</Link>
    </section>
  )
}
