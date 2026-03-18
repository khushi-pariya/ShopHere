import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth'

export function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [password, setPassword] = useState(user?.password ?? '')

  useEffect(() => {
    setName(user?.name ?? '')
    setEmail(user?.email ?? '')
    setPassword(user?.password ?? '')
  }, [user])

  const canSave = useMemo(() => {
    return name.trim().length >= 2 && email.trim().length > 3 && password.trim().length >= 4
  }, [email, name, password])

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <div className="text-2xl font-black tracking-tight text-slate-900">Profile</div>
        <div className="mt-2 text-sm text-slate-600">
          Update your details here. Next login will use the edited credentials.
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-800">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-800">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-800">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="text"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
            <div className="mt-1 text-xs text-slate-500">
              Stored in localStorage (no backend in this task).
            </div>
          </div>
        </div>

        <button
          disabled={!canSave}
          onClick={() => updateProfile({ name, email, password })}
          className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Save changes
        </button>
      </div>

      <div className="rounded-2xl bg-indigo-50 p-6 ring-1 ring-indigo-100">
        <div className="text-sm font-semibold text-indigo-900">Quick note</div>
        <div className="mt-1 text-sm text-indigo-900/80">
          Your session expires in 5 minutes after login. If it expires, you’ll be redirected to the
          login page.
        </div>
      </div>
    </div>
  )
}

