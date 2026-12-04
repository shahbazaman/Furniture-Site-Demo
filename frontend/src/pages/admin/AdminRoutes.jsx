import { Navigate, Route, Routes } from "react-router-dom"
import ProtectedRoute from "../../components/ProtectedRoute"
import AdminLayout from "./AdminLayout"
import Login from "./Login"
import Dashboard from "./Dashboard"
import Products from "./Products"
import ProductForm from "./ProductForm"
import Categories from "./Categories"
import Enquiries from "./Enquiries"
import Orders from "./Orders"
import Testimonials from "./Testimonials"
import Settings from "./Settings"

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route
        element={
          <ProtectedRoute requireAdmin={true}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="products/new" element={<ProductForm />} />
        <Route path="products/:id" element={<ProductForm />} />
        <Route path="categories" element={<Categories />} />
        <Route path="enquiries" element={<Enquiries />} />
        <Route path="orders" element={<Orders />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  )
}
