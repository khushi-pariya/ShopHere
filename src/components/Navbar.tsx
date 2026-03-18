import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import logo from '../assets/shophere-logo.svg'

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          'rounded-lg px-3 py-2 text-sm font-medium transition',
          isActive
            ? 'bg-gradient-to-r from-[#0ea5e9] via-[#6366f1] to-[#a855f7] text-white shadow-lg'
            : 'text-slate-700 hover:bg-gradient-to-r hover:from-[#0ea5e9] hover:via-[#6366f1] hover:to-[#a855f7] hover:text-white',
        ].join(' ')
      }
    >
      {label}
    </NavLink>
  )
}

export function Navbar() {
  const { logout, sessionRemainingMs } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()

  const minutes = Math.floor(sessionRemainingMs / 60000)
  const seconds = Math.floor((sessionRemainingMs % 60000) / 1000)
  const sessionLabel =
    sessionRemainingMs > 0 ? `${minutes}:${String(seconds).padStart(2, '0')}` : '0:00'

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link to="/dashboard" className="flex items-center gap-2">
          <img src={logo} alt="ShopHere logo" className="h-9 w-9" />
          <div className="leading-tight">
            <div className="text-base font-extrabold tracking-tight text-slate-900">ShopHere</div>
            <div className="text-xs text-slate-500">E‑Commerce Dashboard</div>
          </div>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          <NavItem to="/products" label="Products" />
          <NavItem to="/cart" label={`Cart (${totalItems})`} />
          <NavItem to="/profile" label="Profile" />
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <div className="hidden rounded-xl bg-gradient-to-r from-[#0ea5e9] via-[#6366f1] to-[#a855f7] px-3 py-2 text-xs font-semibold text-white shadow-lg md:block">
            <span>Session</span> {sessionLabel}
          </div>

          {/* <div className="hidden text-sm text-slate-700 sm:block">
            Hi, <span className="font-semibold">{user?.name ?? 'User'}</span>
          </div> */}

          <button
            onClick={() => {
              logout()
              navigate('/login')
            }}
            className="rounded-xl bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-[0.99]"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
          <NavItem to="/products" label="Products" />
          <NavItem to="/cart" label={`Cart (${totalItems})`} />
          <NavItem to="/profile" label="Profile" />
        </div>
        <div className="mx-auto flex max-w-6xl justify-end px-4 pb-3">
          <div className="rounded-xl bg-gradient-to-r from-[#0ea5e9] via-[#6366f1] to-[#a855f7] px-3 py-2 text-xs font-semibold text-white shadow-lg">
            <span>Session</span> {sessionLabel}
          </div>
        </div>
      </div>
    </header>
  )
}

