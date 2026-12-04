import { useEffect, useState } from "react"
import { categoryService } from "../../services/categoryService"
import SEO from "../../components/SEO"

const inp = "w-full border border-champagne bg-ivory px-3 py-2 text-sm outline-none focus:border-burgundy"

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ name: "", slug: "", description: "", coverImage: "", active: true })
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const load = () => {
    categoryService
      .list({ all: "true" })
      .then(setCategories)
      .catch(() => setError("Unable to load categories."))
  }

  useEffect(load, [])

  const reset = () => {
    setEditingId(null)
    setForm({ name: "", slug: "", description: "", coverImage: "", active: true })
  }

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError("")
    try {
      if (editingId) {
        const updated = await categoryService.update(editingId, form)
        setCategories((prev) => prev.map((c) => (c._id === editingId ? updated : c)))
      } else {
        const created = await categoryService.create(form)
        setCategories((prev) => [...prev, created])
      }
      reset()
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save category.")
    } finally {
      setBusy(false)
    }
  }

  const startEdit = (c) => {
    setEditingId(c._id)
    setForm({
      name: c.name || "",
      slug: c.slug || "",
      description: c.description || "",
      coverImage: c.coverImage || "",
      active: Boolean(c.active),
    })
  }

  const remove = async (c) => {
    if (!window.confirm(`Delete "${c.name}"?`)) return
    try {
      await categoryService.remove(c._id)
      setCategories((prev) => prev.filter((x) => x._id !== c._id))
    } catch {
      setError("Failed to delete category.")
    }
  }

  return (
    <>
      <SEO title="Categories — RUVARI Admin" />
      <div className="space-y-8">
        <div>
          <p className="eyebrow text-walnut">Collections</p>
          <h1 className="text-3xl md:text-4xl mt-1">Categories</h1>
        </div>

        <form onSubmit={submit} className="bg-cream border border-champagne p-6 space-y-4">
          <h2 className="eyebrow text-walnut">{editingId ? "Edit Category" : "Add Category"}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              required
              placeholder="Category name *"
              className={inp}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Slug (auto if blank)"
              className={inp}
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
            <input
              placeholder="Cover image URL"
              className={inp}
              value={form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
              />
              Active
            </label>
          </div>
          <textarea
            rows={2}
            placeholder="Description"
            className={inp}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          {error && <p className="text-xs text-burgundy">{error}</p>}
          <div className="flex gap-3">
            <button disabled={busy} className="btn btn-solid !py-2 !px-5">
              {busy ? "Saving…" : editingId ? "Update" : "Create"}
            </button>
            {editingId && (
              <button type="button" onClick={reset} className="btn btn-line !py-2 !px-5">
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="grid sm:grid-cols-2 gap-4">
          {categories.map((c) => (
            <div key={c._id} className="bg-cream border border-champagne p-5 flex justify-between gap-4">
              <div>
                <p className="serif text-2xl">{c.name}</p>
                <p className="text-xs text-warm">{c.slug} · {c.active ? "Active" : "Hidden"}</p>
                {c.description && <p className="text-xs text-charcoal/80 mt-2">{c.description}</p>}
              </div>
              <div className="flex flex-col items-end gap-2 text-xs shrink-0">
                <button type="button" onClick={() => startEdit(c)} className="underline">
                  Edit
                </button>
                <button type="button" onClick={() => remove(c)} className="underline text-burgundy">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
