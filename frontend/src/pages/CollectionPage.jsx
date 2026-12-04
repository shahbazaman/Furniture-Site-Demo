import { useEffect, useState } from "react"
import { Link, useParams, useSearchParams } from "react-router-dom"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import ProductCard from "../components/ProductCard"
import { categoryService } from "../services/categoryService"
import { productService } from "../services/productService"

export default function CollectionPage() {
  const { slug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [currentCategory, setCurrentCategory] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const search = searchParams.get("search") || ""
  const material = searchParams.get("material") || ""
  const [searchInput, setSearchInput] = useState(search)

  useEffect(() => {
    setSearchInput(search)
  }, [search])

  useEffect(() => {
    let active = true
    categoryService
      .list()
      .then((list) => {
        if (active) setCategories(list)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError("")

    const isAll = !slug || slug === "all"
    const catPromise = isAll
      ? Promise.resolve(null)
      : categoryService.getBySlug(slug).catch(() => null)

    const prodPromise = productService.list({
      ...(isAll ? {} : { category: slug }),
      ...(search ? { search } : {}),
      ...(material ? { material } : {}),
    })

    Promise.all([catPromise, prodPromise])
      .then(([cat, data]) => {
        if (!active) return
        setCurrentCategory(cat)
        setProducts(data.products || [])
      })
      .catch((err) => {
        if (!active) return
        const detail = err?.response?.data?.message || err?.message
        setError(
          detail
            ? `Unable to load pieces right now (${detail}).`
            : "Unable to load pieces right now. Please try again."
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug, search, material])

  const pageTitle = currentCategory?.name
    ? `${currentCategory.name} — NAUME`
    : "All Collections — NAUME"

  const applySearch = (e) => {
    e.preventDefault()
    const next = new URLSearchParams(searchParams)
    if (searchInput.trim()) next.set("search", searchInput.trim())
    else next.delete("search")
    setSearchParams(next)
  }

  return (
    <>
      <SEO
        title={pageTitle}
        description={currentCategory?.description || "Explore curated NAUME furniture collections."}
      />
      <Nav />
      <main className="pt-24 sm:pt-28 pb-20 sm:pb-24 px-5 sm:px-8 md:px-12 min-h-screen bg-ivory">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow text-walnut">Collection</p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl mt-2">
            {currentCategory?.name || "All Pieces"}
          </h1>
          {currentCategory?.description && (
            <p className="text-warm mt-4 max-w-2xl">{currentCategory.description}</p>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-champagne py-4">
            <div className="flex flex-wrap gap-2">
              <Link
                to="/collections/all"
                className={
                  "px-3 py-1.5 text-xs uppercase tracking-widest border transition " +
                  (!slug || slug === "all"
                    ? "bg-burgundy text-ivory border-burgundy"
                    : "border-champagne text-charcoal hover:border-walnut")
                }
              >
                All
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/collections/${cat.slug}`}
                  className={
                    "px-3 py-1.5 text-xs uppercase tracking-widest border transition " +
                    (slug === cat.slug
                      ? "bg-burgundy text-ivory border-burgundy"
                      : "border-champagne text-charcoal hover:border-walnut")
                  }
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            <form onSubmit={applySearch} className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search pieces…"
                className="flex-1 sm:w-56 bg-transparent border border-champagne px-3 py-1.5 text-sm outline-none focus:border-burgundy"
              />
              <button type="submit" className="btn btn-solid !py-1.5 !px-4">
                Filter
              </button>
            </form>
          </div>

          {loading ? (
            <p className="text-sm text-warm py-16">Loading pieces…</p>
          ) : error ? (
            <p className="text-sm text-burgundy py-16">{error}</p>
          ) : products.length === 0 ? (
            <div className="py-16 space-y-4">
              <p className="text-warm">No pieces matched your current filter.</p>
              <Link to="/collections/all" className="btn btn-line">
                View all pieces
              </Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
