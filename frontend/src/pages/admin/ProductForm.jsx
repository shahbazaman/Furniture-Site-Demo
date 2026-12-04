import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { productService } from "../../services/productService"
import { categoryService } from "../../services/categoryService"
import SEO from "../../components/SEO"

const EMPTY_FORM = {
  name: "",
  slug: "",
  sku: "",
  category: "",
  description: "",
  price: "",
  modelUrl: "",
  dimensions: "",
  stockStatus: "made_to_order",
  featured: false,
  active: true,
  images: [],
  materials: [],
  colours: [],
  woodFinishes: [],
  specifications: [],
}

const inp = "w-full border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-burgundy"

export default function ProductForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY_FORM)
  const [categories, setCategories] = useState([])
  const [newImageUrl, setNewImageUrl] = useState("")
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    categoryService
      .list({ all: "true" })
      .then(setCategories)
      .catch(() => {})

    if (!isEdit) return
    productService
      .getBySlug(id)
      .then((p) => {
        setForm({
          name: p.name || "",
          slug: p.slug || "",
          sku: p.sku || "",
          category: p.category?._id || p.category || "",
          description: p.description || "",
          price: p.price !== null && p.price !== undefined ? String(p.price) : "",
          modelUrl: p.modelUrl || "",
          dimensions: p.dimensions || "",
          stockStatus: p.stockStatus || "made_to_order",
          featured: Boolean(p.featured),
          active: p.active !== undefined ? Boolean(p.active) : true,
          images: p.images || [],
          materials: p.materials || [],
          colours: p.colours || [],
          woodFinishes: p.woodFinishes || [],
          specifications: p.specifications || [],
        })
      })
      .catch(() => setError("Unable to load product."))
      .finally(() => setLoading(false))
  }, [id, isEdit])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError("")
    try {
      const payload = {
        ...form,
        category: form.category || null,
        price: form.price === "" ? null : Number(form.price),
      }
      if (isEdit) {
        await productService.update(id, payload)
      } else {
        await productService.create(payload)
      }
      navigate("/admin/products")
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save product.")
    } finally {
      setSaving(false)
    }
  }

  const addImage = () => {
    const trimmed = newImageUrl.trim()
    if (!trimmed) return
    setForm((f) => ({ ...f, images: [...f.images, trimmed] }))
    setNewImageUrl("")
  }

  const updateListItem = (field, index, key, value) => {
    setForm((f) => ({
      ...f,
      [field]: f[field].map((item, i) => (i === index ? { ...item, [key]: value } : item)),
    }))
  }

  const removeListItem = (field, index) => {
    setForm((f) => ({
      ...f,
      [field]: f[field].filter((_, i) => i !== index),
    }))
  }

  if (loading) return <p className="text-sm text-warm">Loading product…</p>

  return (
    <>
      <SEO title={`${isEdit ? "Edit" : "New"} Product — RUVARI Admin`} />
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-walnut">Catalogue</p>
            <h1 className="text-3xl md:text-4xl mt-1">
              {isEdit ? "Edit Product" : "New Product"}
            </h1>
          </div>
          <Link to="/admin/products" className="btn btn-line !py-2 !px-4">
            Back to List
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 bg-cream border border-champagne p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="eyebrow block mb-1.5">Name *</label>
              <input
                required
                className={inp}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="eyebrow block mb-1.5">Slug (auto if blank)</label>
              <input
                className={inp}
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
              />
            </div>
            <div>
              <label className="eyebrow block mb-1.5">Category</label>
              <select
                className={inp}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="">Uncategorized</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="eyebrow block mb-1.5">SKU</label>
              <input
                className={inp}
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
              />
            </div>
            <div>
              <label className="eyebrow block mb-1.5">Price (INR, leave blank for enquiry)</label>
              <input
                type="number"
                min="0"
                className={inp}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
            <div>
              <label className="eyebrow block mb-1.5">Stock Status</label>
              <select
                className={inp}
                value={form.stockStatus}
                onChange={(e) => setForm({ ...form, stockStatus: e.target.value })}
              >
                <option value="made_to_order">Made to Order</option>
                <option value="in_stock">In Stock</option>
                <option value="enquire">Available on Enquiry</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
            <div>
              <label className="eyebrow block mb-1.5">Dimensions</label>
              <input
                className={inp}
                placeholder="e.g. 240 × 105 × 82 cm"
                value={form.dimensions}
                onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
              />
            </div>
            <div>
              <label className="eyebrow block mb-1.5">3D GLB Model URL</label>
              <input
                className={inp}
                placeholder="/models/sofa.glb or https://..."
                value={form.modelUrl}
                onChange={(e) => setForm({ ...form, modelUrl: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="eyebrow block mb-1.5">Description</label>
            <textarea
              rows={3}
              className={inp}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured on Homepage
            </label>
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
              />
              Active / Visible
            </label>
          </div>

          <div className="border-t border-champagne pt-6 space-y-3">
            <h2 className="eyebrow text-walnut">Image URLs</h2>
            <div className="flex gap-2">
              <input
                className={inp}
                placeholder="https://... or /images/..."
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
              />
              <button type="button" onClick={addImage} className="btn btn-line !py-2 !px-4 shrink-0">
                Add URL
              </button>
            </div>
            {form.images.length > 0 && (
              <ul className="space-y-2">
                {form.images.map((url, idx) => (
                  <li key={idx} className="flex items-center gap-3 bg-ivory p-2 border border-champagne">
                    <img src={url} alt="" className="w-10 h-10 object-cover bg-cream" />
                    <span className="text-xs flex-1 truncate">{url}</span>
                    <button
                      type="button"
                      onClick={() => removeListItem("images", idx)}
                      className="text-xs text-burgundy underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-champagne pt-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="eyebrow text-walnut">Materials / Upholstery</h2>
              <button
                type="button"
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    materials: [...f.materials, { id: "", label: "", rough: 0.8, metal: 0 }],
                  }))
                }
                className="btn btn-line !py-1.5 !px-3"
              >
                + Add Material
              </button>
            </div>
            {form.materials.map((m, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  className={inp + " col-span-4"}
                  placeholder="Label (e.g. Velvet)"
                  value={m.label}
                  onChange={(e) => updateListItem("materials", idx, "label", e.target.value)}
                />
                <input
                  className={inp + " col-span-3"}
                  placeholder="ID (e.g. velvet)"
                  value={m.id}
                  onChange={(e) => updateListItem("materials", idx, "id", e.target.value)}
                />
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="1"
                  className={inp + " col-span-2"}
                  title="Roughness"
                  value={m.rough ?? 0.8}
                  onChange={(e) => updateListItem("materials", idx, "rough", e.target.value)}
                />
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="1"
                  className={inp + " col-span-2"}
                  title="Metalness"
                  value={m.metal ?? 0}
                  onChange={(e) => updateListItem("materials", idx, "metal", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => removeListItem("materials", idx)}
                  className="col-span-1 text-xs text-burgundy underline"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {[
            ["colours", "Colours"],
            ["woodFinishes", "Wood Finishes"],
          ].map(([field, label]) => (
            <div key={field} className="border-t border-champagne pt-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="eyebrow text-walnut">{label}</h2>
                <button
                  type="button"
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      [field]: [...f[field], { id: "", label: "", hex: "#603637" }],
                    }))
                  }
                  className="btn btn-line !py-1.5 !px-3"
                >
                  + Add
                </button>
              </div>
              {form[field].map((item, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    className={inp + " col-span-4"}
                    placeholder="Label"
                    value={item.label}
                    onChange={(e) => updateListItem(field, idx, "label", e.target.value)}
                  />
                  <input
                    className={inp + " col-span-3"}
                    placeholder="ID"
                    value={item.id}
                    onChange={(e) => updateListItem(field, idx, "id", e.target.value)}
                  />
                  <input
                    type="color"
                    className="col-span-1 h-9 w-full border border-champagne bg-ivory cursor-pointer"
                    value={item.hex || "#603637"}
                    onChange={(e) => updateListItem(field, idx, "hex", e.target.value)}
                  />
                  <input
                    className={inp + " col-span-3"}
                    placeholder="#603637"
                    value={item.hex}
                    onChange={(e) => updateListItem(field, idx, "hex", e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeListItem(field, idx)}
                    className="col-span-1 text-xs text-burgundy underline"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          ))}

          <div className="border-t border-champagne pt-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="eyebrow text-walnut">Specifications</h2>
              <button
                type="button"
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    specifications: [...f.specifications, { label: "", value: "" }],
                  }))
                }
                className="btn btn-line !py-1.5 !px-3"
              >
                + Add Row
              </button>
            </div>
            {form.specifications.map((s, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  className={inp + " col-span-5"}
                  placeholder="Label (e.g. Frame)"
                  value={s.label}
                  onChange={(e) => updateListItem("specifications", idx, "label", e.target.value)}
                />
                <input
                  className={inp + " col-span-6"}
                  placeholder="Value (e.g. Kiln-dried solid teak)"
                  value={s.value}
                  onChange={(e) => updateListItem("specifications", idx, "value", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => removeListItem("specifications", idx)}
                  className="col-span-1 text-xs text-burgundy underline"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {error && <p className="text-sm text-burgundy">{error}</p>}

          <div className="pt-2">
            <button disabled={saving} className="btn btn-solid">
              {saving ? "Saving…" : isEdit ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
