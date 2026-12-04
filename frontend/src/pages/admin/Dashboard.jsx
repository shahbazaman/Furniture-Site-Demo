import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { settingsService } from "../../services/settingsService"
import SEO from "../../components/SEO"

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    settingsService
      .getStats()
      .then(setStats)
      .catch((err) => setError(err.response?.data?.message || "Could not load dashboard metrics."))
  }, [])

  const cards = stats
    ? [
        { label: "Products", value: stats.products, sub: `${stats.activeProducts} active`, to: "/admin/products" },
        { label: "Categories", value: stats.categories, sub: "Collections", to: "/admin/categories" },
        { label: "Enquiries", value: stats.enquiries, sub: `${stats.newEnquiries} new`, to: "/admin/enquiries" },
        { label: "Orders", value: stats.orders, sub: `${stats.pendingOrders} pending`, to: "/admin/orders" },
        {
          label: "Testimonials",
          value: stats.testimonials,
          sub: `${stats.approvedTestimonials} approved`,
          to: "/admin/testimonials",
        },
      ]
    : []

  return (
    <>
      <SEO title="Dashboard — RUVARI Admin" />
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-walnut">Overview</p>
            <h1 className="text-3xl md:text-4xl mt-1">Atelier Dashboard</h1>
          </div>
          <Link to="/admin/products/new" className="btn btn-solid">
            Add New Piece
          </Link>
        </div>

        {error && <p className="text-sm text-burgundy">{error}</p>}

        {!stats && !error ? (
          <p className="text-sm text-warm">Loading statistics…</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cards.map((c) => (
              <Link
                key={c.label}
                to={c.to}
                className="bg-cream border border-champagne p-6 hover:border-burgundy transition block"
              >
                <p className="eyebrow text-walnut">{c.label}</p>
                <p className="serif text-5xl mt-3 text-charcoal">{c.value}</p>
                <p className="text-xs text-warm mt-2">{c.sub}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
