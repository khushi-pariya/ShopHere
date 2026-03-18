import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-200">
      <div className="text-2xl font-black tracking-tight text-slate-900">Page not found</div>
      <div className="mt-2 text-slate-600">Let’s get you back to shopping.</div>
      <Link
        to="/dashboard"
        className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
      >
        Go to Dashboard
      </Link>
    </div>
  )
}

