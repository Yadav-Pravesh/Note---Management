export default function Toast({ message }) {
  if (!message) return null
  return (
    <div className="toast-enter fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-xl" role="status" aria-live="polite">
      {message}
    </div>
  )
}
