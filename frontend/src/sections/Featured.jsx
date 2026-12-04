import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { productService } from "../services/productService"
import ProductCard from "../components/ProductCard"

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

  useEffect(() => {
    let active = true
    productService
      .list({ featured: true })
      .then((data) => {
        if (!active) return
        const list = data.products || []
        if (list.length > 0) {
          setItems(list)
          setLive(true)
        } else {
          return productService.list({ limit: 4 }).then((all) => {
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

  return (
    <section id="featured" className="relative z-20 bg-ivory px-5 sm:px-8 md:px-12 py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-10">
        <div>
          <p className="eyebrow text-walnut">Featured</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl mt-2">Selected pieces</h2>
        </div>
        <Link to="/collections/all" className="eyebrow text-burgundy hover:underline">
          View all pieces
        </Link>
      </div>
      {!live && items && (
        <p className="text-xs text-warm mb-6">
          Backend not connected — showing clearly labelled sample cards.
        </p>
      )}
      {live && items && items.length === 0 && (
        <p className="text-sm text-warm">No featured products published yet.</p>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {(items || []).map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </section>
  )
}
