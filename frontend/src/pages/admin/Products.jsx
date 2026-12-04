import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { productService } from "../../services/productService"
import { formatPrice, formatStockStatus } from "../../utils/format"
import SEO from "../../components/SEO"

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const load = () => {
    setLoading(true)
    productService
      .list({ all: "true", limit: 100 })
      .then((d) => setProducts(d.products || []))
      .catch(() => setError("Failed to load products."))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const toggleField = async (p, field) => {
    try {
      const updated = await productService.update(p._id, { [field]: !p[field] })
      setProducts((prev) => prev.map((x) => (x._id === p._id ? updated : x)))
    } catch {
      setError("Failed to update product.")
    }
  }

  const handleDelete = async (p) => {
    if (!window.confirm(`Delete "${p.name}"?`)) return
    try {
      await productService.remove(p._id)
      setProducts((prev) => prev.filter((x) => x._id !== p._id))
    } catch {
      setError("Failed to delete product.")
    }
  }

  return (
    <>
      <SEO title="Products — RUVARI Admin" />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-walnut">Catalogue</p>
            <h1 className="text-3xl md:text-4xl mt-1">Products</h1>
          </div>
          <Link to="/admin/products/new" className="btn btn-solid">
            Add Product
          </Link>
        </div>

        {error && <p className="text-sm text-burgundy">{error}</p>}

        {loading ? (
          <p className="text-sm text-warm">Loading products…</p>
        ) : products.length === 0 ? (
          <p className="text-sm text-warm">No products yet.</p>
        ) : (
          <div className="overflow-x-auto bg-cream border border-champagne">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-champagne eyebrow text-walnut">
                <tr>
                  <th className="p-4">Piece</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Featured</th>
                  <th className="p-4">Active</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-champagne">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-ivory/50">
                    <td className="p-4">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-warm">{p.slug}</p>
                    </td>
                    <td className="p-4 text-warm">{p.category?.name || "—"}</td>
                    <td className="p-4">{formatPrice(p.price) || "Enquire"}</td>
                    <td className="p-4 text-xs">{formatStockStatus(p.stockStatus)}</td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => toggleField(p, "featured")}
                        className={
                          "px-2.5 py-1 text-xs border " +
                          (p.featured
                            ? "bg-burgundy text-ivory border-burgundy"
                            : "border-champagne text-warm")
                        }
                      >
                        {p.featured ? "Featured" : "Standard"}
                      </button>
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => toggleField(p, "active")}
                        className={
                          "px-2.5 py-1 text-xs border " +
                          (p.active
                            ? "bg-walnut text-ivory border-walnut"
                            : "border-champagne text-warm")
                        }
                      >
                        {p.active ? "Active" : "Hidden"}
                      </button>
                    </td>
                    <td className="p-4 text-right space-x-3 whitespace-nowrap">
                      <Link
                        to={`/admin/products/${p._id}`}
                        className="text-xs underline text-charcoal hover:text-burgundy"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(p)}
                        className="text-xs underline text-burgundy"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
