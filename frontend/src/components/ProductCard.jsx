import { useEffect, useState } from "react"
import { Heart } from "lucide-react"
import { Link } from "react-router-dom"
import { useWishlist } from "../context/WishlistContext"
import { formatPrice } from "../utils/format"

export default function ProductCard({ product }) {
  const { has, toggle } = useWishlist()
  const wished = has(product._id)
  const priceLabel = formatPrice(product.price)
  const images = Array.isArray(product.images) ? product.images.filter(Boolean) : []
  const targetUrl = !product.sample && product.slug ? `/products/${product.slug}` : null

  const [hovered, setHovered] = useState(false)
  const [angleIdx, setAngleIdx] = useState(0)

  useEffect(() => {
    if (!hovered || images.length <= 1) {
      setAngleIdx(0)
      return
    }
    // Immediately show the alternate angle on hover, then cycle smoothly across all angles.
    setAngleIdx(1)
    const timer = setInterval(() => {
      setAngleIdx((i) => (i + 1) % images.length)
    }, 1300)
    return () => clearInterval(timer)
  }, [hovered, images.length])

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggle(product._id)
  }

  const inner = (
    <>
      <div
        className={(images.length > 0 ? "bg-cream" : "ph") + " aspect-[3/4] overflow-hidden relative"}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {images.map((src, idx) => (
          <img
            key={src + idx}
            src={src}
            alt={idx === 0 ? product.name : `${product.name} — angle ${idx + 1}`}
            loading={idx === 0 ? "lazy" : "eager"}
            className={
              "absolute inset-0 w-full h-full object-cover transition-all duration-700 " +
              (idx === angleIdx
                ? "opacity-100 scale-100 group-hover:scale-105 z-[1]"
                : "opacity-0 scale-105 pointer-events-none z-0")
            }
          />
        ))}
        {images.length > 1 && hovered && (
          <div className="absolute bottom-3 inset-x-3 z-10 flex gap-1.5 pointer-events-none">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={
                  "h-0.5 flex-1 transition-colors duration-300 " +
                  (idx === angleIdx ? "bg-ivory" : "bg-ivory/40")
                }
              />
            ))}
          </div>
        )}
        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-10 p-2 bg-ivory/85 backdrop-blur-sm rounded-full text-charcoal hover:text-burgundy transition"
        >
          <Heart size={16} fill={wished ? "#603637" : "none"} />
        </button>
      </div>
      <p className="eyebrow text-warm mt-4">
        {product.category?.name || (typeof product.category === "string" ? product.category : "Collection")}
      </p>
      <h3 className="text-xl sm:text-2xl mt-1 group-hover:text-burgundy transition-colors">
        {product.name}
      </h3>
      {product.description && (
        <p className="text-sm text-warm mt-1 line-clamp-2">{product.description}</p>
      )}
      {priceLabel && <p className="mt-2 text-sm text-charcoal">{priceLabel}</p>}
    </>
  )

  if (targetUrl) {
    return (
      <article className="group">
        <Link to={targetUrl} className="block focus-visible:outline-none">
          {inner}
        </Link>
      </article>
    )
  }

  return <article className="group">{inner}</article>
}
