import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function ProtectedRoute({ children, requireAdmin = true }) {
  const { isAuthenticated, isAdmin, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-6">
        <p className="eyebrow text-walnut">Verifying session…</p>
      </div>
    )
  }

  if (!isAuthenticated || (requireAdmin && !isAdmin)) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return children
}
