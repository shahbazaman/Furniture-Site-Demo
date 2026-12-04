import { useState } from "react"
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom"
import { LogOut, ExternalLink, Menu, X } from "lucide-react"
import { useAuth } from "../../context/AuthContext"

const NAV_ITEMS = [
  ["Overview", "/admin", true],
  ["Products", "/admin/products"],
  ["Categories", "/admin/categories"],
  ["Enquiries", "/admin/enquiries"],
  ["Orders", "/admin/orders"],
  ["Testimonials", "/admin/testimonials"],
  ["Settings", "/admin/settings"],
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate("/admin/login")
  }

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-burgundy text-ivory flex flex-col justify-between shrink-0">
        <div>
          <div className="px-5 sm:px-6 py-4 md:py-6 border-b border-ivory/15 flex items-center justify-between">
            <div>
              <p className="serif text-xl md:text-2xl tracking-[0.3em]">RUVARI</p>
              <p className="eyebrow text-champagne mt-1">Admin Atelier</p>
            </div>
            <button
              type="button"
              className="md:hidden p-1 text-ivory"
              aria-label={menuOpen ? "Close admin menu" : "Open admin menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav
            aria-label="Admin navigation"
            className={`${menuOpen ? "block" : "hidden"} md:block p-4 space-y-1`}
          >
            {NAV_ITEMS.map(([label, to, end]) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  "block px-4 py-2.5 text-xs uppercase tracking-[0.2em] transition " +
                  (isActive
                    ? "bg-ivory text-burgundy font-medium"
                    : "text-ivory/80 hover:bg-deep hover:text-ivory")
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div
          className={`${menuOpen ? "block" : "hidden"} md:block p-5 border-t border-ivory/15 space-y-3 text-xs`}
        >
          {user && (
            <div className="text-ivory/75">
              <p className="font-medium text-ivory">{user.name}</p>
              <p className="truncate">{user.email}</p>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-champagne hover:text-ivory"
            >
              <ExternalLink size={14} />
              View Storefront
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 text-ivory/80 hover:text-ivory text-left"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-6 md:p-10 overflow-x-hidden">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
