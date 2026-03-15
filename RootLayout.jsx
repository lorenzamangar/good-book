import { Outlet, Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export default function RootLayout() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-light-grey">
      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <Link to={user ? '/dashboard' : '/'} className="text-2xl font-serif text-primary-green font-bold">🌿 Good Book</Link>
        {user ? <button onClick={signOut} className="text-mid-grey hover:text-dark-text">Logout</button> : <Link to="/login" className="text-mid-grey hover:text-dark-text">Login</Link>}
      </header>
      <main className="p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}