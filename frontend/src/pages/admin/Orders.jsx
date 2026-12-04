import { useEffect, useState } from "react"
import { orderService } from "../../services/orderService"
import { formatPrice } from "../../utils/format"
import SEO from "../../components/SEO"

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    orderService
      .list()
      .then(setOrders)
      .catch(() => setError("Unable to load orders."))
      .finally(() => setLoading(false))
  }, [])

  const updateStatus = async (id, patch) => {
    try {
      const updated = await orderService.updateStatus(id, patch)
      setOrders((prev) => prev.map((o) => (o._id === id ? updated : o)))
    } catch {
      setError("Failed to update order status.")
    }
  }

  return (
    <>
      <SEO title="Orders — RUVARI Admin" />
      <div className="space-y-6">
        <div>
          <p className="eyebrow text-walnut">Fulfillment</p>
          <h1 className="text-3xl md:text-4xl mt-1">Orders</h1>
        </div>

        {error && <p className="text-sm text-burgundy">{error}</p>}

        {loading ? (
          <p className="text-sm text-warm">Loading orders…</p>
        ) : orders.length === 0 ? (
          <p className="text-sm text-warm">No orders recorded yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o._id} className="bg-cream border border-champagne p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="serif text-2xl">{o.customerInfo?.name}</p>
                    <p className="text-xs text-warm">
                      {o.customerInfo?.email} · {o.customerInfo?.phone} ·{" "}
                      {new Date(o.createdAt).toLocaleString()}
                    </p>
                    <p className="text-xs text-warm mt-1">
                      Ship to: {o.shipping?.address}, {o.shipping?.city} {o.shipping?.postalCode}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 items-center">
                    <span className="font-medium text-sm">{formatPrice(o.totalAmount)}</span>
                    <select
                      value={o.orderStatus}
                      onChange={(e) => updateStatus(o._id, { orderStatus: e.target.value })}
                      className="border border-champagne bg-ivory px-2.5 py-1.5 text-xs uppercase tracking-wider"
                    >
                      {["pending", "confirmed", "in_production", "shipped", "delivered", "cancelled"].map(
                        (s) => (
                          <option key={s} value={s}>
                            {s.replace("_", " ")}
                          </option>
                        )
                      )}
                    </select>
                    <select
                      value={o.paymentStatus}
                      onChange={(e) => updateStatus(o._id, { paymentStatus: e.target.value })}
                      className="border border-champagne bg-ivory px-2.5 py-1.5 text-xs uppercase tracking-wider"
                    >
                      {["pending", "paid", "failed", "refunded"].map((s) => (
                        <option key={s} value={s}>
                          Pay: {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <ul className="text-xs space-y-1 bg-ivory p-3 border border-champagne">
                  {o.items.map((item, idx) => (
                    <li key={idx}>
                      {item.name} × {item.quantity} ({formatPrice(item.unitPrice)})
                      {[item.selectedMaterial, item.selectedColour, item.selectedWood]
                        .filter(Boolean)
                        .join(" / ") &&
                        ` — ${[item.selectedMaterial, item.selectedColour, item.selectedWood]
                          .filter(Boolean)
                          .join(" / ")}`}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
