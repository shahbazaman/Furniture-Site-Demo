import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { categoryService } from "../services/categoryService"

const FALLBACK_CATEGORIES = [
  { name: "Living Room", slug: "living-room", span: "md:col-span-7", coverImage: "/images/jean-philippe-delberghe-FWDHciBr55Q-unsplash.jpg" },
  { name: "Bedroom", slug: "bedroom", span: "md:col-span-5", coverImage: "/images/urban-vintage-jWK-1PJMFeM-unsplash.jpg" },
  { name: "Dining Room", slug: "dining-room", span: "md:col-span-5", coverImage: "/images/jonathan-borba-YdomJdFdbDo-unsplash.jpg" },
  { name: "Office Furniture", slug: "office-furniture", span: "md:col-span-7", coverImage: "/images/scopic-ltd-NLlWwR4d3qU-unsplash.jpg" },
  { name: "Sofas & Lounge Chairs", slug: "sofas-and-lounge-chairs", span: "md:col-span-7", coverImage: "/images/ambo-ampeng-KEGGJPKxcSc-unsplash.jpg" },
  { name: "Custom Furniture", slug: "custom-furniture", span: "md:col-span-5", coverImage: "/images/hadi-yazdi-aznaveh-FoTZazW3WxY-unsplash.jpg" },
]

const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-7", "md:col-span-5"]

export default function Collections() {
  const [items, setItems] = useState(FALLBACK_CATEGORIES)
  const [live, setLive] = useState(false)

  useEffect(() => {
    let active = true
    categoryService
      .list()
      .then((cats) => {
        if (!active || !cats.length) return
        setItems(
          cats.map((c, idx) => ({
            ...c,
            span: SPANS[idx % SPANS.length],
          }))
        )
        setLive(true)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="collections" className="relative z-20 bg-cream px-5 sm:px-8 md:px-12 py-16 md:py-24">
      <p className="eyebrow text-walnut">Signature Collections</p>
      <h2 className="text-3xl sm:text-4xl md:text-6xl mt-3 mb-8 md:mb-12">Spaces, composed.</h2>
      <div className="grid md:grid-cols-12 gap-5">
        {items.map((c, idx) => (
          <Link
            key={c._id || c.slug}
            to={`/collections/${c.slug}`}
            className={"group relative block overflow-hidden aspect-[4/3] " + (c.span || SPANS[idx % SPANS.length])}
          >
            {c.coverImage ? (
              <img
                src={c.coverImage}
                alt={c.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="ph absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent" />
            <span className="absolute left-6 bottom-8 serif text-3xl text-ivory drop-shadow-sm">
              {c.name}
            </span>
          </Link>
        ))}
      </div>
      {!live && (
        <p className="text-xs text-warm mt-6">
          Showing default collections — connect backend to manage categories dynamically.
        </p>
      )}
    </section>
  )
}
