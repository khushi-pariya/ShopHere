import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'

function StatCard({
  title,
  value,
  to,
  hint,
}: {
  title: string
  value: string
  to: string
  hint: string
}) {
  return (
    <Link
      to={to}
      className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-slate-300"
    >
      <div className="text-sm font-semibold text-slate-700">{title}</div>
      <div className="mt-2 text-3xl font-black tracking-tight text-slate-900">{value}</div>
      <div className="mt-3 text-sm text-slate-500 group-hover:text-slate-600">{hint}</div>
    </Link>
  )
}

export function DashboardPage() {
  const { user, sessionRemainingMs } = useAuth()
  const { totalItems, totalPrice } = useCart()

  const minutes = Math.floor(sessionRemainingMs / 60000)
  const seconds = Math.floor((sessionRemainingMs % 60000) / 1000)
  const sessionLabel =
    sessionRemainingMs > 0 ? `${minutes}:${String(seconds).padStart(2, '0')}` : '0:00'

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-lg">
        <div className="text-sm text-white/70">Welcome</div>
        <div className="mt-1 text-3xl font-black tracking-tight">{user?.name ?? 'User'}</div>
        <div className="mt-3 flex flex-wrap gap-3">
          <div className="rounded-xl bg-white/10 px-4 py-2 text-sm">
            <span className="text-white/70">Email:</span> <span className="font-semibold">{user?.email}</span>
          </div>
          <div className="rounded-xl bg-white/10 px-4 py-2 text-sm">
            <span className="text-white/70">Session time:</span>{' '}
            <span className="font-semibold">{sessionLabel}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Products" value="Browse" to="/products" hint="Explore FakeStore products." />
        <StatCard
          title="Cart Items"
          value={String(totalItems)}
          to="/cart"
          hint="Manage quantities and checkout."
        />
        <StatCard
          title="Cart Total"
          value={`$${totalPrice.toFixed(2)}`}
          to="/cart"
          hint="See your subtotal and total."
        />
      </div>
    </div>
  )
}

