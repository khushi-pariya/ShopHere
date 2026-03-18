import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/shophere-logo.svg'
import { useAuth } from '../hooks/useAuth'

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const canSubmit = useMemo(() => {
    return name.trim().length >= 2 && email.trim().length > 3 && password.trim().length >= 4
  }, [email, name, password])

  return (
    <div className="min-h-full bg-slate-50">
      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-stretch gap-10 px-4 py-10 md:grid-cols-2 md:py-16">
        <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center gap-3">
            <img src={logo} alt="ShopHere logo" className="h-12 w-12" />
            <div>
              <div className="text-2xl font-extrabold tracking-tight text-slate-900">ShopHere</div>
              <div className="text-sm text-slate-600">Create your account</div>
            </div>
          </div>

          <div className="mt-10 space-y-4">
            <div className="text-4xl font-black leading-tight tracking-tight text-slate-900">
              Start shopping in minutes.
            </div>
            <p className="max-w-md text-slate-600">
              Register once. Your details are stored in localStorage. You can edit them later from
              the Profile page.
            </p>
          </div>

          <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-2xl" />
          <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-sky-500/10 blur-2xl" />
        </div>

        <div className="flex items-center">
          <div className="w-full rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="text-2xl font-extrabold tracking-tight text-slate-900">Register</div>
            <div className="mt-1 text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
                Login
              </Link>
            </div>

            <form
              className="mt-8 space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                const ok = register({ name, email, password })
                if (ok) navigate('/login')
              }}
            >
              <div>
                <label className="text-sm font-semibold text-slate-800">Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-800">Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  type="email"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-800">Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 4 characters"
                  type="password"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>

              <button
                type="submit"
                disabled={!canSubmit}
                className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Create account
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

