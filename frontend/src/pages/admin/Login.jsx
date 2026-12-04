import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import SEO from "../../components/SEO"

export default function Login() {
  const { isAuthenticated, isAdmin, login, logout } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  if (isAuthenticated && isAdmin) {
    return <Navigate to={location.state?.from || "/admin"} replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setBusy(true)
    try {
      const user = await login(email, password)
      if (user.role !== "admin") {
        logout()
        setError("This account does not have administrator privileges.")
        return
      }
      navigate(location.state?.from || "/admin", { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || "Sign in failed. Verify credentials and server status.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <SEO title="Admin Sign In — RUVARI" />
      <div className="min-h-screen bg-ivory flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-cream border border-champagne p-8 md:p-10 space-y-6">
          <div>
            <p className="eyebrow text-walnut">RUVARI</p>
            <h1 className="text-3xl md:text-4xl mt-2">Admin Sign In</h1>
            <p className="text-xs text-warm mt-2">
              Authenticate with your administrator credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="eyebrow block mb-1.5 text-charcoal">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-champagne bg-ivory px-3 py-2.5 text-sm outline-none focus:border-burgundy"
              />
            </div>
            <div>
              <label className="eyebrow block mb-1.5 text-charcoal">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-champagne bg-ivory px-3 py-2.5 text-sm outline-none focus:border-burgundy"
              />
            </div>
            {error && (
              <p role="alert" className="text-xs text-burgundy">
                {error}
              </p>
            )}
            <button disabled={busy} className="btn btn-solid w-full">
              {busy ? "Signing In…" : "Sign In"}
            </button>
          </form>

          <Link to="/" className="eyebrow text-walnut inline-block hover:underline">
            ← Return to storefront
          </Link>
        </div>
      </div>
    </>
  )
}
