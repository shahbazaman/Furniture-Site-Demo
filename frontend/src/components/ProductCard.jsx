import { Heart } from "lucide-react"
import { Link } from "react-router-dom"
import { useWishlist } from "../context/WishlistContext"
import { formatPrice } from "../utils/format"

export default function ProductCard({ product }) {
  const { has, toggle } = useWishlist()
  const wished = has(product._id)
  const priceLabel = formatPrice(product.price)
  const imageUrl = Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : ""

  return (
    <article className="group">
      <div className="ph aspect-[3/4] overflow-hidden relative">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 relative z-[1]"
          />
        )}
        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          onClick={() => toggle(product._id)}
          className="absolute top-3 right-3 z-10 p-1.5 bg-ivory/80 backdrop-blur-sm rounded-full text-charcoal hover:text-burgundy transition"
        >
          <Heart size={16} fill={wished ? "#603637" : "none"} />
        </button>
      </div>
      <p className="eyebrow text-warm mt-4">
        {product.category?.name || (typeof product.category === "string" ? product.category : "Collection")}
      </p>
      <h3 className="text-2xl mt-1">{product.name}</h3>
      {product.description && <p className="text-sm text-warm mt-1 line-clamp-2">{product.description}</p>}
      {priceLabel && <p className="mt-2 text-sm text-charcoal">{priceLabel}</p>}
      {!product.sample && product.slug && (
        <Link
          to={`/products/${product.slug}`}
          className="eyebrow text-burgundy mt-3 inline-block hover:underline"
        >
          View details
        </Link>
      )}
    </article>
  )
}
