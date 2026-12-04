import { Link } from "react-router-dom"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import { useCart } from "../context/CartContext"
import { useSettings } from "../context/SettingsContext"
import { formatPrice } from "../utils/format"

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart()
  const { settings } = useSettings()

  return (
    <>
      <SEO title="Shopping Bag — RUVARI" />
      <Nav />
      <main className="pt-28 pb-24 px-6 md:px-12 min-h-screen bg-ivory">
        <div className="max-w-5xl mx-auto">
          <p className="eyebrow text-walnut">Bag</p>
          <h1 className="text-4xl md:text-5xl mt-2 mb-10">Selected Pieces</h1>

          {items.length === 0 ? (
            <div className="py-16 border-t border-champagne space-y-4">
              <p className="text-warm">Your bag is currently empty.</p>
              <Link to="/collections/all" className="btn btn-solid">
                Explore Collections
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 divide-y divide-champagne border-t border-champagne">
                {items.map((item) => (
                  <div key={item.key} className="py-6 flex gap-5 items-start">
                    <div className="w-24 h-28 bg-cream shrink-0 overflow-hidden">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="ph w-full h-full" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <Link to={`/products/${item.slug}`} className="serif text-2xl hover:underline">
                        {item.name}
                      </Link>
                      <p className="text-xs text-warm">
                        {[item.material, item.colour, item.wood].filter(Boolean).join(" · ")}
                      </p>
                      <p className="text-sm mt-1">{formatPrice(item.price) || "Price on enquiry"}</p>
                      <div className="flex items-center gap-4 pt-2">
                        <div className="inline-flex items-center border border-champagne text-xs">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="px-2.5 py-1"
                          >
                            −
                          </button>
                          <span className="px-3 py-1">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="px-2.5 py-1"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-xs text-burgundy underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-cream p-6 h-fit space-y-4 border border-champagne">
                <h2 className="eyebrow text-walnut">Summary</h2>
                <div className="flex justify-between text-sm border-b border-champagne pb-3">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal) || "—"}</span>
                </div>
                {settings?.checkoutEnabled ? (
                  <Link to="/checkout" className="btn btn-solid w-full text-center block">
                    Proceed to Checkout
                  </Link>
                ) : (
                  <p className="text-xs text-warm">
                    Online checkout is disabled. Please submit an enquiry for bespoke quotes.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
