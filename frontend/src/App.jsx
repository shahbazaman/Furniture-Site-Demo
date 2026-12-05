import { lazy, Suspense, useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import MobileBottomBar from "./components/MobileBottomBar"
import { AuthProvider } from "./context/AuthContext"
import { SettingsProvider } from "./context/SettingsContext"
import { WishlistProvider } from "./context/WishlistContext"
import { CartProvider } from "./context/CartContext"
import Home from "./pages/Home"
import CollectionPage from "./pages/CollectionPage"
import ProductPage from "./pages/ProductPage"
import CartPage from "./pages/CartPage"
import CheckoutPage from "./pages/CheckoutPage"
import OrderConfirmation from "./pages/OrderConfirmation"
import Privacy from "./pages/Privacy"
import Terms from "./pages/Terms"
import NotFound from "./pages/NotFound"

const AdminRoutes = lazy(() => import("./pages/admin/AdminRoutes"))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <WishlistProvider>
          <CartProvider>
            <ScrollManager />
            <Suspense
              fallback={
                <div className="min-h-screen bg-ivory flex items-center justify-center">
                  <p className="eyebrow text-walnut">Loading…</p>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collections/:slug" element={<CollectionPage />} />
                <Route path="/products/:slug" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/orders/:id" element={<OrderConfirmation />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/admin/*" element={<AdminRoutes />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <MobileBottomBar />
          </CartProvider>
        </WishlistProvider>
      </SettingsProvider>
    </AuthProvider>
  )
}
