import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { productService } from "../services/productService"

const LOOKBOOK_ITEMS = [
  {
    label: "Contemporary Living Room",
    img: "/images/jean-philippe-delberghe-FWDHciBr55Q-unsplash.jpg",
  },
  {
    label: "Minimalist Bedroom",
    img: "/images/urban-vintage-jWK-1PJMFeM-unsplash.jpg",
  },
  {
    label: "Luxury Dining Room",
    img: "/images/jonathan-borba-YdomJdFdbDo-unsplash.jpg",
  },
  {
    label: "Modern Office",
    img: "/images/scopic-ltd-NLlWwR4d3qU-unsplash.jpg",
  },
  {
    label: "Warm Wooden Interiors",
    img: "/images/mohid-tahir-BHThOmX0yGs-unsplash.jpg",
  },
]

const FALLBACK_PIECES = [
  {
    _id: "lb1",
    name: "NAUME Signature Sofa",
    slug: "naume-signature-sofa",
    category: "Sofas & Lounge Chairs",
    images: ["/images/products/naume-signature-sofa/1.jpg"],
  },
  {
    _id: "lb2",
    name: "Mid-Century Lounge Chair",
    slug: "mid-century-lounge-chair",
    category: "Sofas & Lounge Chairs",
    images: ["/images/products/mid-century-lounge-chair/1.jpg"],
  },
  {
    _id: "lb3",
    name: "Dining Table & Chairs Set",
    slug: "dining-table-and-chairs-set",
    category: "Dining Room",
    images: ["/images/products/dining-table-and-chairs-set/1.jpg"],
  },
  {
    _id: "lb4",
    name: "Heritage Wood & Leather Sofa",
    slug: "heritage-wood-leather-sofa",
    category: "Living Room",
    images: ["/images/products/heritage-wood-leather-sofa/1.jpg"],
  },
]

export default function Lookbook() {
  const [idx, setIdx] = useState(0)
  const [pieces, setPieces] = useState(FALLBACK_PIECES)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(null)

  useEffect(() => {
    if (paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % LOOKBOOK_ITEMS.length)
    }, 4200)
    return () => clearInterval(timer)
  }, [paused])

  useEffect(() => {
    let active = true
    productService
      .list({ limit: 4 })
      .then((d) => {
        if (active && d?.products?.length) setPieces(d.products.slice(0, 4))
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const prev = () => setIdx((i) => (i - 1 + LOOKBOOK_ITEMS.length) % LOOKBOOK_ITEMS.length)
  const next = () => setIdx((i) => (i + 1) % LOOKBOOK_ITEMS.length)

  const onTouchStart = (e) => {
    touchStart.current = e.touches?.[0]?.clientX ?? null
  }
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const endX = e.changedTouches?.[0]?.clientX ?? touchStart.current
    const dx = endX - touchStart.current
    touchStart.current = null
    if (Math.abs(dx) > 40) {
      if (dx < 0) next()
      else prev()
    }
  }

  return (
    <section className="relative z-20 bg-ivory border-t border-[#ECE6DD] px-5 sm:px-8 md:px-12 py-10 md:py-14">
      <div className="text-center mb-6 md:mb-8">
        <p className="eyebrow text-walnut">Lookbook</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl mt-1.5">Interior inspiration</h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div
          className="lg:col-span-7 relative overflow-hidden bg-cream aspect-[4/3] sm:aspect-[16/11] touch-pan-y select-none border border-[#ECE6DD]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            setPaused(true)
            onTouchStart(e)
          }}
          onTouchEnd={(e) => {
            onTouchEnd(e)
            setPaused(false)
          }}
        >
          {LOOKBOOK_ITEMS.map((item, i) => (
            <img
              key={item.label}
              src={item.img}
              alt={item.label}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className={
                "absolute inset-0 w-full h-full object-cover transition-all duration-700 " +
                (i === idx ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none")
              }
            />
          ))}
          <span className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent pointer-events-none" />

          <button
            type="button"
            onClick={prev}
            aria-label="Previous interior look"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-ivory/90 hover:bg-ivory text-charcoal shadow-sm flex items-center justify-center transition"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next interior look"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-ivory/90 hover:bg-ivory text-charcoal shadow-sm flex items-center justify-center transition"
          >
            <ChevronRight size={18} />
          </button>

          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-3">
            <span className="bg-ivory/90 backdrop-blur-sm text-charcoal text-xs px-3 py-1.5 rounded-full">
              {String(idx + 1).padStart(2, "0")} / {String(LOOKBOOK_ITEMS.length).padStart(2, "0")}
            </span>
            <span className="serif text-xl sm:text-2xl text-ivory drop-shadow-sm">
              {LOOKBOOK_ITEMS[idx].label}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            {pieces.map((p, i) => (
              <Link
                key={p._id || p.slug}
                to={`/products/${p.slug}`}
                className="group flex items-center gap-4 p-3 bg-ivory border border-[#E6DFD5] hover:border-burgundy/60 transition"
              >
                <div className="w-16 h-16 shrink-0 bg-cream overflow-hidden">
                  {p.images?.[0] ? (
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="ph w-full h-full" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] tracking-[0.2em] text-warm uppercase">
                    {String(i + 1).padStart(2, "0")} ·{" "}
                    {p.category?.name || (typeof p.category === "string" ? p.category : "Collection")}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-charcoal truncate group-hover:text-burgundy transition-colors mt-0.5">
                    {p.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <Link
            to="/collections/all"
            className="btn border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory text-center w-full !py-3.5"
          >
            Explore All Pieces
          </Link>
        </div>
      </div>
    </section>
  )
}
