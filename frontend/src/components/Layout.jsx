import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { FlaskConical, LayoutDashboard, Menu, ShieldCheck, X } from 'lucide-react'
import BackendStatus from './BackendStatus'

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/demo', label: 'Demo', icon: FlaskConical },
]

function navClass({ isActive }) {
  const base = 'flex items-center gap-3 rounded-md px-3 py-2 text-sm'
  return isActive
    ? `${base} bg-slate-800 text-white`
    : `${base} text-slate-400 hover:bg-slate-800/60 hover:text-white`
}

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen md:flex">
      <header className="border-b border-slate-800 bg-slate-900 md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:border-r md:border-b-0">
        <div className="flex items-center justify-between p-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 font-semibold text-white"
          >
            <ShieldCheck className="size-5 text-emerald-400" aria-hidden="true" />
            PromptGuard
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="rounded-md p-2 text-slate-300 hover:bg-slate-800 md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <div
          id="main-menu"
          className={`${menuOpen ? 'block' : 'hidden'} md:flex md:flex-1 md:flex-col`}
        >
          <nav aria-label="Main" className="px-2 pb-4">
            <ul className="space-y-1">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <NavLink to={to} end onClick={closeMenu} className={navClass}>
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-slate-800 p-4 md:mt-auto">
            <BackendStatus />
          </div>
        </div>
      </header>

      <main className="min-w-0 flex-1 px-6 py-10 md:px-10">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
