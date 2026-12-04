import { useEffect, useMemo, useState } from "react"
import { Link, useParams, useSearchParams } from "react-router-dom"
import { SlidersHorizontal } from "lucide-react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import ProductCard from "../components/ProductCard"
import { categoryService } from "../services/categoryService"
import { productService } from "../services/productService"
import { getDisplayPrice } from "../utils/format"

export default function CollectionPage() {
  const { slug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [currentCategory, setCurrentCategory] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [sortBy, setSortBy] = useState("featured")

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

  const sortedProducts = useMemo(() => {
    const list = [...products]
    if (sortBy === "featured") {
      return list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    }
    if (sortBy === "alpha-asc") {
      return list.sort((a, b) => (a.name || "").localeCompare(b.name || ""))
    }
    if (sortBy === "alpha-desc") {
      return list.sort((a, b) => (b.name || "").localeCompare(a.name || ""))
    }
    if (sortBy === "price-asc") {
      return list.sort((a, b) => getDisplayPrice(a) - getDisplayPrice(b))
    }
    if (sortBy === "price-desc") {
      return list.sort((a, b) => getDisplayPrice(b) - getDisplayPrice(a))
    }
    if (sortBy === "newest") {
      return list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    }
    return list
  }, [products, sortBy])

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
          <div className="mb-8">
            <p className="eyebrow text-walnut">Collection</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl mt-1.5">
              {currentCategory?.name || "All Pieces"}
            </h1>
            {currentCategory?.description && (
              <p className="text-warm mt-3 max-w-2xl text-sm">{currentCategory.description}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#E6DFD5] py-3.5">
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              aria-expanded={filtersOpen}
              className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-charcoal hover:text-burgundy transition"
            >
              <SlidersHorizontal size={15} />
              <span>Filter</span>
              {((slug && slug !== "all") || search) && (
                <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
              )}
            </button>

            <div className="flex items-center gap-3">
              <label htmlFor="collection-sort" className="text-[11px] tracking-[0.2em] uppercase text-charcoal">
                Sort by
              </label>
              <select
                id="collection-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-ivory border border-[#DCD4C8] px-3 py-1.5 text-xs sm:text-sm text-charcoal outline-none focus:border-burgundy"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="alpha-asc">Alphabetically, A–Z</option>
                <option value="alpha-desc">Alphabetically, Z–A</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
              </select>
            </div>
          </div>

          {filtersOpen && (
            <div className="py-4 border-b border-[#E6DFD5] flex flex-wrap items-center justify-between gap-4 bg-cream/40 px-4">
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/collections/all"
                  className={
                    "px-3 py-1.5 text-xs uppercase tracking-widest border transition " +
                    (!slug || slug === "all"
                      ? "bg-burgundy text-ivory border-burgundy"
                      : "bg-ivory border-[#DCD4C8] text-charcoal hover:border-walnut")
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
                        : "bg-ivory border-[#DCD4C8] text-charcoal hover:border-walnut")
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
                  className="flex-1 sm:w-56 bg-ivory border border-[#DCD4C8] px-3 py-1.5 text-sm outline-none focus:border-burgundy"
                />
                <button type="submit" className="btn btn-solid !py-1.5 !px-4">
                  Apply
                </button>
              </form>
            </div>
          )}

          {loading ? (
            <p className="text-sm text-warm py-16">Loading pieces…</p>
          ) : error ? (
            <p className="text-sm text-burgundy py-16">{error}</p>
          ) : sortedProducts.length === 0 ? (
            <div className="py-16 space-y-4">
              <p className="text-warm">No pieces matched your current filter.</p>
              <Link to="/collections/all" className="btn btn-line">
                View all pieces
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 mt-8">
              {sortedProducts.map((p) => (
                <ProductCard key={p._id} product={p} showBadge minimal />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
