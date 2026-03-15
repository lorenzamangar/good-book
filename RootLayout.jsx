import { Outlet, Link, NavLink, useLocation } from 'react-router-dom'
import { BarChart3, BookOpen, LayoutDashboard, LogOut, Plus, UserRound } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'

const navigation = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/log/new', label: 'New Log', icon: Plus },
  { to: '/history', label: 'History', icon: BookOpen },
  { to: '/insights', label: 'Insights', icon: BarChart3 },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

export default function RootLayout() {
  const location = useLocation()
  const { user, signOut } = useAuth()
  const isMarketingPage = !user && (location.pathname === '/' || location.pathname === '/login' || location.pathname === '/signup')

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-white/60 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-reading items-center justify-between px-4 py-4 sm:px-6 md:px-8">
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-light-green text-xl text-primary-green shadow-card">
              <span aria-hidden="true">🌿</span>
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-primary-green">Good Book</div>
              <div className="text-xs uppercase tracking-[0.2em] text-mid-grey">Dermatitis Tracker</div>
            </div>
          </Link>

          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              {navigation.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive ? 'bg-light-green text-primary-green' : 'text-mid-grey hover:bg-white hover:text-dark-text'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {!isMarketingPage && (
                <Link to="/" className="hidden text-sm font-medium text-mid-grey hover:text-dark-text sm:block">
                  Home
                </Link>
              )}
              <Link to="/login" className="text-sm font-medium text-mid-grey hover:text-dark-text">
                Login
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className={user ? 'app-shell' : 'mx-auto w-full max-w-reading px-4 py-8 sm:px-6 md:px-8 md:py-12'}>
        <Outlet />
      </main>

      {user && (
        <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-white/70 bg-white/95 px-2 py-2 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-reading items-center justify-between gap-1">
            {navigation.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex min-h-11 flex-1 flex-col items-center justify-center rounded-lg px-2 py-2 text-[11px] font-medium transition ${
                    isActive ? 'bg-light-green text-primary-green' : 'text-mid-grey'
                  }`
                }
              >
                <Icon className="mb-1 h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </div>
  )
}
