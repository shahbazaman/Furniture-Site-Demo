import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { categoryService } from "../services/categoryService"
import { useAutoCarousel } from "../hooks/useAutoCarousel"

const FALLBACK_CATEGORIES = [
  { name: "Living Room", slug: "living-room", coverImage: "/images/jean-philippe-delberghe-FWDHciBr55Q-unsplash.jpg" },
  { name: "Bedroom", slug: "bedroom", coverImage: "/images/urban-vintage-jWK-1PJMFeM-unsplash.jpg" },
  { name: "Dining Room", slug: "dining-room", coverImage: "/images/jonathan-borba-YdomJdFdbDo-unsplash.jpg" },
  { name: "Office Furniture", slug: "office-furniture", coverImage: "/images/scopic-ltd-NLlWwR4d3qU-unsplash.jpg" },
  { name: "Sofas & Lounge Chairs", slug: "sofas-and-lounge-chairs", coverImage: "/images/ambo-ampeng-KEGGJPKxcSc-unsplash.jpg" },
  { name: "Custom Furniture", slug: "custom-furniture", coverImage: "/images/hadi-yazdi-aznaveh-FoTZazW3WxY-unsplash.jpg" },
]

export default function Collections() {
  const [items, setItems] = useState(FALLBACK_CATEGORIES)
  const [live, setLive] = useState(false)
  const trackRef = useRef()
  const pauseHandlers = useAutoCarousel(trackRef, { intervalMs: 3600, gap: 16 })

  useEffect(() => {
    let active = true
    categoryService
      .list()
      .then((cats) => {
        if (!active || !cats.length) return
        setItems(cats)
        setLive(true)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const scrollTrack = (dir) => {
    const el = trackRef.current
    if (!el) return
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width
    const step = isMobile && cardWidth ? cardWidth + 12 : Math.max(260, el.clientWidth * 0.72)
    el.scrollBy({ left: dir * step, behavior: "smooth" })
  }

  return (
    <section
      id="collections"
      className="relative z-20 bg-ivory border-t border-[#ECE6DD] px-5 sm:px-8 md:px-12 py-10 md:py-14"
    >
      <div className="text-center mb-6 md:mb-8">
        <p className="eyebrow text-walnut">Spaces, composed</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl mt-1.5">Explore Categories</h2>
      </div>

      <div className="relative" {...pauseHandlers}>
        <button
          type="button"
          onClick={() => scrollTrack(-1)}
          aria-label="Scroll categories left"
          className="flex absolute left-1.5 md:left-2 top-1/2 -translate-y-1/2 z-10 h-9 w-9 md:h-10 md:w-10 rounded-full bg-ivory/95 hover:bg-ivory text-charcoal shadow-md border border-[#E5DDD2] items-center justify-center transition"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          ref={trackRef}
          className="flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((c) => (
            <Link
              key={c._id || c.slug}
              to={`/collections/${c.slug}`}
              className="group shrink-0 snap-start w-[66%] sm:w-[44%] md:w-[31%] lg:w-[23.8%] flex flex-col overflow-hidden bg-cream border border-[#ECE6DD]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-cream">
                {c.coverImage ? (
                  <img
                    src={c.coverImage}
                    alt={c.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="ph w-full h-full transition-transform duration-700 group-hover:scale-105" />
                )}
              </div>
              <span className="bg-burgundy text-ivory text-center py-2.5 px-2 text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase truncate">
                {c.name}
              </span>
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollTrack(1)}
          aria-label="Scroll categories right"
          className="flex absolute right-1.5 md:right-2 top-1/2 -translate-y-1/2 z-10 h-9 w-9 md:h-10 md:w-10 rounded-full bg-ivory/95 hover:bg-ivory text-charcoal shadow-md border border-[#E5DDD2] items-center justify-center transition"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {!live && (
        <p className="text-xs text-warm text-center mt-5">
          Showing default collections — connect backend to manage categories dynamically.
        </p>
      )}
    </section>
  )
}
