import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import { useCart } from "../context/CartContext"
import { useSettings } from "../context/SettingsContext"
import { orderService } from "../services/orderService"
import { formatPrice } from "../utils/format"

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart()
  const { settings } = useSettings()
  const navigate = useNavigate()

  const [customerInfo, setCustomerInfo] = useState({ name: "", email: "", phone: "" })
  const [shipping, setShipping] = useState({
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError("")
    try {
      const payload = {
        customerInfo,
        shipping,
        items: items.map((i) => ({
          product: i.productId,
          selectedMaterial: i.material,
          selectedColour: i.colour,
          selectedWood: i.wood,
          quantity: i.quantity,
        })),
      }
      const data = await orderService.create(payload)
      clear()
      navigate(`/orders/${data.order._id}`, { state: { order: data.order } })
    } catch (err) {
      setError(err.response?.data?.message || "Checkout could not be completed.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <SEO title="Checkout — RUVARI" />
      <Nav />
      <main className="pt-28 pb-24 px-6 md:px-12 min-h-screen bg-ivory">
        <div className="max-w-4xl mx-auto">
          <p className="eyebrow text-walnut">Checkout</p>
          <h1 className="text-4xl md:text-5xl mt-2 mb-8">Order Details</h1>

          {!settings?.checkoutEnabled ? (
            <div className="bg-cream p-8 border border-champagne space-y-4">
              <p className="text-sm text-charcoal">
                Online checkout is not enabled at this time. Please submit an enquiry for bespoke
                quotations and delivery scheduling.
              </p>
              <Link to="/#contact" className="btn btn-solid">
                Submit an Enquiry
              </Link>
            </div>
          ) : items.length === 0 ? (
            <div className="space-y-4">
              <p className="text-warm">Your bag is empty.</p>
              <Link to="/collections/all" className="btn btn-solid">
                Browse Pieces
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h2 className="eyebrow text-walnut">Contact &amp; Shipping</h2>
                <input
                  required
                  placeholder="Full name"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  className="w-full border border-champagne bg-transparent px-3 py-2.5 text-sm"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  className="w-full border border-champagne bg-transparent px-3 py-2.5 text-sm"
                />
                <input
                  required
                  placeholder="Phone"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  className="w-full border border-champagne bg-transparent px-3 py-2.5 text-sm"
                />
                <input
                  required
                  placeholder="Street address"
                  value={shipping.address}
                  onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                  className="w-full border border-champagne bg-transparent px-3 py-2.5 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="City"
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    className="w-full border border-champagne bg-transparent px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="State"
                    value={shipping.state}
                    onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    className="w-full border border-champagne bg-transparent px-3 py-2.5 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Postal code"
                    value={shipping.postalCode}
                    onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                    className="w-full border border-champagne bg-transparent px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Country"
                    value={shipping.country}
                    onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
                    className="w-full border border-champagne bg-transparent px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="bg-cream p-6 border border-champagne h-fit space-y-4">
                <h2 className="eyebrow text-walnut">Order Summary</h2>
                <ul className="space-y-2 text-sm divide-y divide-champagne">
                  {items.map((item) => (
                    <li key={item.key} className="pt-2 flex justify-between gap-4">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>{formatPrice((Number(item.price) || 0) * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between font-medium border-t border-champagne pt-3">
                  <span>Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {error && <p className="text-xs text-burgundy">{error}</p>}
                <button disabled={busy} className="btn btn-solid w-full">
                  {busy ? "Placing Order…" : "Place Order"}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
