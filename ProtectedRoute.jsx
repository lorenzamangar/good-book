import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="app-shell">
        <div className="hero-card flex min-h-[40vh] items-center justify-center px-6 py-16 text-center">
          <div>
            <p className="eyebrow mb-3">Preparing your journal</p>
            <h1 className="text-fluid-2xl">Loading Good Book</h1>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}
