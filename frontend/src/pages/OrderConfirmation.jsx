import { Link, useLocation, useParams } from "react-router-dom"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import { formatPrice } from "../utils/format"

export default function OrderConfirmation() {
  const { id } = useParams()
  const { state } = useLocation()
  const order = state?.order

  return (
    <>
      <SEO title="Order Recorded — RUVARI" />
      <Nav />
      <main className="pt-28 pb-24 px-6 md:px-12 min-h-[75vh] bg-ivory">
        <div className="max-w-2xl mx-auto bg-cream p-8 border border-champagne space-y-4">
          <p className="eyebrow text-walnut">Order Reference</p>
          <h1 className="text-3xl md:text-4xl">Order #{id}</h1>
          {order ? (
            <div className="space-y-2 text-sm text-charcoal">
              <p>Status: {order.orderStatus}</p>
              <p>Payment Status: {order.paymentStatus}</p>
              <p>Total: {formatPrice(order.totalAmount)}</p>
            </div>
          ) : (
            <p className="text-sm text-warm">
              Your order reference has been recorded. Our concierge will follow up with confirmation.
            </p>
          )}
          <Link to="/collections/all" className="btn btn-solid inline-block mt-4">
            Continue Exploring
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
