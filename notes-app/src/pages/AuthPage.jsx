import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/authContext.js'
import Icon from '../components/Icon.jsx'

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register'
  const { user, signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [confirmVisible, setConfirmVisible] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to="/" replace />

  async function submit(event) {
    event.preventDefault()
    setError('')
    if (isRegister && password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    try {
      const credentials = { email, password, ...(isRegister ? { name } : {}) }
      if (isRegister) await signUp(credentials)
      else await signIn(credentials)
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (authError) {
      setError(authError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_.95fr]">
      <section className="flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <Link className="mb-12 inline-flex items-center gap-3" to="/login">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-600 text-white"><Icon name="spark" /></span>
            <span className="text-lg font-extrabold tracking-[-0.05em]">thoughtful<span className="text-indigo-600">.</span></span>
          </Link>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Your ideas, in one place</p>
          <h1 className="text-3xl font-extrabold tracking-[-0.05em] text-slate-900">{isRegister ? 'Create your account' : 'Welcome back'}</h1>
          <p className="mt-2 text-sm text-slate-500">{isRegister ? 'Sign up to start keeping your notes together.' : 'Sign in to pick up where you left off.'}</p>

          <form className="mt-8 space-y-5" onSubmit={submit}>
            {isRegister && (
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Name</span>
                <input className="form-input" type="text" autoComplete="name" required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
              </label>
            )}
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
              <input className="form-input" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
              <span className="relative block">
                <input className="form-input pr-12" type={passwordVisible ? 'text' : 'password'} autoComplete={isRegister ? 'new-password' : 'current-password'} required minLength={8} maxLength={72} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" />
                <button className="icon-button absolute right-2 top-1/2 -translate-y-1/2" type="button" onClick={() => setPasswordVisible((visible) => !visible)} aria-label={passwordVisible ? 'Hide password' : 'Show password'}>
                  <Icon name={passwordVisible ? 'eyeOff' : 'eye'} className="h-4 w-4" />
                </button>
              </span>
            </label>
            {isRegister && (
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Confirm password</span>
                <span className="relative block">
                  <input className="form-input pr-12" type={confirmVisible ? 'text' : 'password'} autoComplete="new-password" required minLength={8} maxLength={72} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Enter your password again" />
                  <button className="icon-button absolute right-2 top-1/2 -translate-y-1/2" type="button" onClick={() => setConfirmVisible((visible) => !visible)} aria-label={confirmVisible ? 'Hide password confirmation' : 'Show password confirmation'}>
                    <Icon name={confirmVisible ? 'eyeOff' : 'eye'} className="h-4 w-4" />
                  </button>
                </span>
              </label>
            )}
            {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">{error}</p>}
            <button className="primary-button w-full" type="submit" disabled={submitting}>
              {submitting ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isRegister ? 'Already have an account?' : 'New to Thoughtful?'}{' '}
            <Link className="font-bold text-indigo-700 hover:text-indigo-900" to={isRegister ? '/login' : '/register'}>
              {isRegister ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
          <p className="mt-8 text-center text-xs leading-5 text-slate-400">Your password is stored as a secure hash. Notes are kept separate for each account.</p>
        </div>
      </section>

      <aside className="relative hidden overflow-hidden bg-[#edeaff] p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-20 h-96 w-96 rounded-full bg-violet-200/70 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-indigo-200/70 blur-3xl" />
        <div className="relative max-w-lg">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-indigo-600 shadow-sm"><Icon name="spark" className="h-7 w-7" /></span>
          <h2 className="mt-10 text-4xl font-extrabold leading-tight tracking-[-0.05em] text-slate-900">A little space for every thought.</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">Collect ideas, sort them your way, and find them again when you need them.</p>
        </div>
        <p className="relative text-xs text-slate-500">Thoughtful Notes · Your personal workspace</p>
      </aside>
    </main>
  )
}
