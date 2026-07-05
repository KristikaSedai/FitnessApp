import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { APP_NAME } from '../config'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/', label: 'Dashboard', icon: '⌂' },
  { to: '/food', label: 'Food', icon: '\u{1F374}' },
  { to: '/workouts', label: 'Workouts', icon: '\u{1F3CB}' },
  { to: '/recipes', label: 'Recipes', icon: '\u{1F4D6}' },
  { to: '/progress', label: 'Progress', icon: '\u{1F4C8}' },
]

export function Layout({ children }: { children: ReactNode }) {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-svh md:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-gray-100 bg-surface md:flex md:flex-col">
        <div className="px-6 py-6">
          <p className="text-lg font-semibold text-brand-600">{APP_NAME}</p>
          {user && <p className="mt-1 truncate text-sm text-ink-muted">{user.name}</p>}
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-secondary hover:bg-gray-50'
                }`
              }
            >
              <span aria-hidden>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-3 pb-6">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-gray-50"
          >
            <span aria-hidden>{'\u{1F6AA}'}</span>
            Log out
          </button>
        </div>
      </aside>

      <div className="flex min-h-svh flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="flex items-center justify-between border-b border-gray-100 bg-surface px-4 py-3 md:hidden">
          <p className="text-base font-semibold text-brand-600">{APP_NAME}</p>
          <button
            onClick={handleLogout}
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:bg-gray-50"
          >
            Log out
          </button>
        </header>

        <main className="flex-1 px-4 py-5 pb-24 md:px-8 md:py-8 md:pb-8">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>

        {/* Mobile bottom tab bar */}
        <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-gray-100 bg-surface md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium ${
                  isActive ? 'text-brand-600' : 'text-ink-muted'
                }`
              }
            >
              <span aria-hidden className="text-base leading-none">
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
