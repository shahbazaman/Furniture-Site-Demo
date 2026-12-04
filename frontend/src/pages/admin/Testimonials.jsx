import { useEffect, useState } from "react"
import { testimonialService } from "../../services/testimonialService"
import { productService } from "../../services/productService"
import SEO from "../../components/SEO"

const inp = "w-full border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-burgundy"

export default function Testimonials() {
  const [items, setItems] = useState([])
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({
    customerName: "",
    review: "",
    rating: 5,
    relatedProduct: "",
    approved: true,
  })
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    testimonialService
      .list({ all: "true" })
      .then(setItems)
      .catch(() => setError("Unable to load testimonials."))
    productService
      .list({ all: "true", limit: 100 })
      .then((d) => setProducts(d.products || []))
      .catch(() => {})
  }, [])

  const create = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError("")
    try {
      const created = await testimonialService.create({
        ...form,
        relatedProduct: form.relatedProduct || null,
      })
      setItems((prev) => [created, ...prev])
      setForm({ customerName: "", review: "", rating: 5, relatedProduct: "", approved: true })
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add testimonial.")
    } finally {
      setBusy(false)
    }
  }

  const toggleApprove = async (item) => {
    try {
      const updated = await testimonialService.update(item._id, { approved: !item.approved })
      setItems((prev) => prev.map((x) => (x._id === item._id ? updated : x)))
    } catch {
      setError("Failed to update testimonial.")
    }
  }

  const remove = async (id) => {
    if (!window.confirm("Remove this testimonial?")) return
    try {
      await testimonialService.remove(id)
      setItems((prev) => prev.filter((x) => x._id !== id))
    } catch {
      setError("Failed to delete testimonial.")
    }
  }

  return (
    <>
      <SEO title="Testimonials — RUVARI Admin" />
      <div className="space-y-8">
        <div>
          <p className="eyebrow text-walnut">Client Words</p>
          <h1 className="text-3xl md:text-4xl mt-1">Testimonials</h1>
        </div>

        <form onSubmit={create} className="bg-cream border border-champagne p-6 space-y-4">
          <h2 className="eyebrow text-walnut">Add Client Testimonial</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <input
              required
              placeholder="Client name *"
              className={inp}
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            />
            <select
              className={inp}
              value={form.relatedProduct}
              onChange={(e) => setForm({ ...form, relatedProduct: e.target.value })}
            >
              <option value="">Related piece (optional)</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
            <select
              className={inp}
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  Rating: {n} / 5
                </option>
              ))}
            </select>
          </div>
          <textarea
            required
            rows={3}
            placeholder="Client review quote *"
            className={inp}
            value={form.review}
            onChange={(e) => setForm({ ...form, review: e.target.value })}
          />
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.approved}
              onChange={(e) => setForm({ ...form, approved: e.target.checked })}
            />
            Approved for public storefront
          </label>
          {error && <p className="text-xs text-burgundy">{error}</p>}
          <div>
            <button disabled={busy} className="btn btn-solid !py-2 !px-5">
              {busy ? "Saving…" : "Add Testimonial"}
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {items.map((t) => (
            <div key={t._id} className="bg-cream border border-champagne p-5 flex justify-between gap-4">
              <div className="space-y-1">
                <p className="serif text-xl">“{t.review}”</p>
                <p className="eyebrow text-warm">
                  {t.customerName} · {t.rating}/5
                  {t.relatedProduct?.name ? ` · ${t.relatedProduct.name}` : ""}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleApprove(t)}
                  className={
                    "px-3 py-1 text-xs border " +
                    (t.approved
                      ? "bg-burgundy text-ivory border-burgundy"
                      : "border-champagne text-charcoal")
                  }
                >
                  {t.approved ? "Approved (Public)" : "Approve"}
                </button>
                <button
                  type="button"
                  onClick={() => remove(t._id)}
                  className="text-xs text-burgundy underline"
                >
                  Reject / Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
