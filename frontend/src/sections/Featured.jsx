import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { productService } from "../services/productService"
import ProductCard from "../components/ProductCard"
import { useAutoCarousel } from "../hooks/useAutoCarousel"

// PLACEHOLDER products shown only if the backend is unreachable. Real catalogue comes from MongoDB (/api/products).
const SAMPLE = [
  {
    _id: "s0",
    name: "NAUME Signature Sofa",
    category: "Sample",
    description: "Sample entry — replaced by database products.",
    images: ["/images/products/naume-signature-sofa/1.jpg"],
    sample: true,
  },
  {
    _id: "s1",
    name: "Mid-Century Lounge Chair",
    category: "Sample",
    description: "Sample entry — replaced by database products.",
    images: ["/images/products/mid-century-lounge-chair/1.jpg"],
    sample: true,
  },
  {
    _id: "s2",
    name: "Dining Table & Chairs Set",
    category: "Sample",
    description: "Sample entry — replaced by database products.",
    images: ["/images/products/dining-table-and-chairs-set/1.jpg"],
    sample: true,
  },
  {
    _id: "s3",
    name: "Heritage Wood & Leather Sofa",
    category: "Sample",
    description: "Sample entry — replaced by database products.",
    images: ["/images/products/heritage-wood-leather-sofa/1.jpg"],
    sample: true,
  },
]

export default function Featured() {
  const [items, setItems] = useState(null)
  const [live, setLive] = useState(false)
  const trackRef = useRef()
  const pauseHandlers = useAutoCarousel(trackRef, {
    intervalMs: 4000,
    gap: 20,
    enabled: Boolean(items && items.length > 1),
  })

  useEffect(() => {
    let active = true
    productService
      .list({ featured: true, limit: 8 })
      .then((data) => {
        if (!active) return
        const list = data.products || []
        if (list.length > 0) {
          setItems(list)
          setLive(true)
        } else {
          return productService.list({ limit: 8 }).then((all) => {
            if (!active) return
            setItems(all.products || [])
            setLive(true)
          })
        }
      })
      .catch(() => {
        if (active) setItems(SAMPLE)
      })
    return () => {
      active = false
    }
  }, [])

  const scrollTrack = (dir) => {
    const el = trackRef.current
    if (!el) return
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width
    const step = isMobile && cardWidth ? cardWidth + 16 : Math.max(260, el.clientWidth * 0.72)
    el.scrollBy({ left: dir * step, behavior: "smooth" })
  }

  return (
    <section
      id="featured"
      className="relative z-20 bg-ivory border-t border-[#ECE6DD] px-5 sm:px-8 md:px-12 py-10 md:py-14"
    >
      <div className="text-center mb-6 md:mb-8">
        <p className="eyebrow text-walnut">Featured</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl mt-1.5">Selected Pieces</h2>
        <Link to="/collections/all" className="inline-block mt-2.5 eyebrow text-burgundy hover:underline">
          View all pieces
        </Link>
      </div>
      {!live && items && (
        <p className="text-xs text-warm text-center mb-5">
          Backend not connected — showing clearly labelled sample cards.
        </p>
      )}
      {live && items && items.length === 0 && (
        <p className="text-sm text-warm text-center">No featured products published yet.</p>
      )}
      <div className="relative" {...pauseHandlers}>
        <button
          type="button"
          onClick={() => scrollTrack(-1)}
          aria-label="Scroll featured pieces left"
          className="flex absolute left-1.5 md:left-2 top-1/2 -translate-y-1/2 z-10 h-9 w-9 md:h-10 md:w-10 rounded-full bg-ivory/95 hover:bg-ivory text-charcoal shadow-md border border-[#E5DDD2] items-center justify-center transition"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {(items || []).map((p) => (
            <div key={p._id} className="shrink-0 snap-start w-[72%] sm:w-[46%] lg:w-[23.8%]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollTrack(1)}
          aria-label="Scroll featured pieces right"
          className="flex absolute right-1.5 md:right-2 top-1/2 -translate-y-1/2 z-10 h-9 w-9 md:h-10 md:w-10 rounded-full bg-ivory/95 hover:bg-ivory text-charcoal shadow-md border border-[#E5DDD2] items-center justify-center transition"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  )
}
