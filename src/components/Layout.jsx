import { NavLink, Outlet } from 'react-router-dom'
import { Activity, BookOpenText, BrainCircuit } from 'lucide-react'
import useAppContext from '../hooks/useAppContext.js'

const navItems = [
  { to: '/', label: 'Dashboard', icon: Activity },
  { to: '/insights', label: 'Insights', icon: BrainCircuit },
  { to: '/journal', label: 'Journal', icon: BookOpenText },
]

function Layout() {
  const { user } = useAppContext()

  return (
    <div className="min-h-screen text-slate-800">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-6 lg:flex-row lg:px-8">
        <aside className="mb-4 rounded-[32px] border border-white/60 bg-white/75 p-5 shadow-[0_20px_80px_rgba(120,98,62,0.12)] backdrop-blur lg:mb-0 lg:mr-6 lg:w-80 lg:p-6">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-teal-700">MindTrack</p>
            <h1 className="mt-3 font-serif text-4xl text-slate-900">Mental wellness with pattern intelligence.</h1>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Track habits, log mood, and turn emotional patterns into weekly clarity.
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-700 p-5 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-teal-100">Profile</p>
            <p className="mt-3 text-2xl font-semibold">{user?.name || 'You'}</p>
            <p className="mt-1 text-sm text-teal-100">{user?.role}</p>
            <p className="mt-4 text-sm leading-6 text-teal-50">{user?.focus}</p>
          </div>

          <nav className="mt-6 flex gap-3 overflow-x-auto lg:flex-col">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex min-w-fit items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-lg'
                      : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200'
                  }`
                }
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="flex-1 rounded-[32px] border border-white/60 bg-white/65 p-4 shadow-[0_20px_80px_rgba(120,98,62,0.1)] backdrop-blur sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
