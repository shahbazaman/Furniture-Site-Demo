import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Heart, MessageCircle, ShoppingBag } from "lucide-react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import ModelViewer from "../three/ModelViewer"
import { productService } from "../services/productService"
import { useSettings } from "../context/SettingsContext"
import { useWishlist } from "../context/WishlistContext"
import { useCart } from "../context/CartContext"
import { setEnquiry } from "../context/enquiry"
import { formatPrice, formatStockStatus } from "../utils/format"
import { buildWhatsAppUrl } from "../utils/whatsapp"
import { buildProductJsonLd } from "../utils/seo"

export default function ProductPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { settings } = useSettings()
  const { has, toggle } = useWishlist()
  const { addItem } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [materialId, setMaterialId] = useState("")
  const [colourId, setColourId] = useState("")
  const [woodId, setWoodId] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [addedNotice, setAddedNotice] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError("")
    productService
      .getBySlug(slug)
      .then((p) => {
        if (!active) return
        setProduct(p)
        setMaterialId(p.materials?.[0]?.id || "")
        setColourId(p.colours?.[0]?.id || "")
        setWoodId(p.woodFinishes?.[0]?.id || "")
        setActiveImage(0)
      })
      .catch((err) => {
        if (!active) return
        setError(err.response?.status === 404 ? "Product not found." : "Unable to load product.")
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  if (loading) {
    return (
      <>
        <Nav />
        <main className="pt-32 pb-24 px-6 md:px-12 min-h-screen bg-ivory">
          <p className="eyebrow text-walnut">Loading piece…</p>
        </main>
        <Footer />
      </>
    )
  }

  if (error || !product) {
    return (
      <>
        <SEO title="Piece Not Found — RUVARI" />
        <Nav />
        <main className="pt-32 pb-24 px-6 md:px-12 min-h-[75vh] bg-ivory flex flex-col items-center justify-center text-center">
          <p className="eyebrow text-walnut">Catalogue</p>
          <h1 className="text-4xl md:text-5xl mt-3">{error || "Product not found."}</h1>
          <Link to="/collections/all" className="btn btn-solid mt-8">
            Browse Collections
          </Link>
        </main>
        <Footer />
      </>
    )
  }

  const materials = product.materials || []
  const colours = product.colours || []
  const woods = product.woodFinishes || []

  const selectedMaterial = materials.find((m) => m.id === materialId) || materials[0] || null
  const selectedColour = colours.find((c) => c.id === colourId) || colours[0] || null
  const selectedWood = woods.find((w) => w.id === woodId) || woods[0] || null

  const images = Array.isArray(product.images) ? product.images : []
  const priceLabel = formatPrice(product.price)
  const wished = has(product._id)
  const productUrl = typeof window !== "undefined" ? window.location.href : ""

  const whatsappUrl = buildWhatsAppUrl(settings?.whatsappNumber, {
    productName: product.name,
    url: productUrl,
    material: selectedMaterial?.label,
    colour: selectedColour?.label,
    wood: selectedWood?.label,
  })

  const handleEnquireForm = () => {
    const parts = [`I would like to enquire about ${product.name} (Qty: ${quantity}).`]
    if (selectedMaterial) parts.push(`Material: ${selectedMaterial.label}`)
    if (selectedColour) parts.push(`Colour: ${selectedColour.label}`)
    if (selectedWood) parts.push(`Wood finish: ${selectedWood.label}`)
    setEnquiry(parts.join(" "), {
      product: product._id,
      selectedMaterial: selectedMaterial?.label || "",
      selectedColour: selectedColour?.label || "",
      selectedWood: selectedWood?.label || "",
    })
    navigate("/#contact")
  }

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: images[0] || "",
      material: selectedMaterial?.label || "",
      colour: selectedColour?.label || "",
      wood: selectedWood?.label || "",
      quantity,
    })
    setAddedNotice(true)
    setTimeout(() => setAddedNotice(false), 2500)
  }

  const brandName = settings?.brand?.name || "RUVARI"
  const jsonLd = buildProductJsonLd(product, productUrl)

  return (
    <>
      <SEO
        title={`${product.name} — ${brandName}`}
        description={product.description || `${product.name} by ${brandName}.`}
        jsonLd={jsonLd}
      />
      <Nav />
      <main className="pt-24 sm:pt-28 pb-20 sm:pb-24 px-5 sm:px-8 md:px-12 min-h-screen bg-ivory">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="eyebrow text-warm mb-8 flex flex-wrap gap-2">
            <Link to="/" className="hover:text-charcoal">Home</Link>
            <span>/</span>
            {product.category ? (
              <>
                <Link to={`/collections/${product.category.slug}`} className="hover:text-charcoal">
                  {product.category.name}
                </Link>
                <span>/</span>
              </>
            ) : (
              <>
                <Link to="/collections/all" className="hover:text-charcoal">Collections</Link>
                <span>/</span>
              </>
            )}
            <span className="text-charcoal">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              {product.modelUrl ? (
                <ModelViewer
                  fabric={selectedMaterial}
                  colour={selectedColour?.hex}
                  wood={selectedWood?.hex}
                  modelUrl={product.modelUrl}
                  fallbackImage={images[0]}
                  productName={product.name}
                />
              ) : images.length > 0 ? (
                <div className="aspect-[4/3] bg-cream overflow-hidden">
                  <img
                    src={images[activeImage] || images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="ph aspect-[4/3]" />
              )}

              {images.length > 0 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((src, idx) => (
                    <button
                      key={src + idx}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={
                        "aspect-square overflow-hidden border transition " +
                        (activeImage === idx ? "border-burgundy" : "border-champagne opacity-80 hover:opacity-100")
                      }
                    >
                      <img src={src} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {product.category?.name && (
                    <p className="eyebrow text-walnut">{product.category.name}</p>
                  )}
                  <h1 className="text-4xl md:text-5xl mt-2">{product.name}</h1>
                  {product.sku && <p className="text-xs text-warm mt-2">SKU: {product.sku}</p>}
                </div>
                <button
                  type="button"
                  aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={wished}
                  onClick={() => toggle(product._id)}
                  className="p-2.5 border border-champagne hover:border-burgundy transition"
                >
                  <Heart size={18} fill={wished ? "#603637" : "none"} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-y border-champagne py-4">
                <span className="text-xl font-light text-charcoal">
                  {priceLabel || "Price on enquiry"}
                </span>
                <span className="eyebrow px-3 py-1 bg-cream text-deep">
                  {formatStockStatus(product.stockStatus)}
                </span>
              </div>

              {product.description && (
                <p className="text-sm text-warm leading-relaxed">{product.description}</p>
              )}

              {materials.length > 0 && (
                <div>
                  <h2 className="eyebrow mb-3">Material / Upholstery</h2>
                  <div className="flex flex-wrap gap-2.5">
                    {materials.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMaterialId(m.id)}
                        aria-pressed={selectedMaterial?.id === m.id}
                        className={
                          "px-3 py-2 text-xs border transition " +
                          (selectedMaterial?.id === m.id
                            ? "border-burgundy bg-burgundy text-ivory"
                            : "border-champagne hover:border-walnut")
                        }
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {colours.length > 0 && (
                <div>
                  <h2 className="eyebrow mb-3">Colour</h2>
                  <div className="flex flex-wrap gap-2.5">
                    {colours.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setColourId(c.id)}
                        aria-pressed={selectedColour?.id === c.id}
                        className={
                          "px-3 py-2 text-xs border flex items-center gap-2 transition " +
                          (selectedColour?.id === c.id
                            ? "border-burgundy bg-burgundy text-ivory"
                            : "border-champagne hover:border-walnut")
                        }
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-warm"
                          style={{ background: c.hex }}
                        />
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {woods.length > 0 && (
                <div>
                  <h2 className="eyebrow mb-3">Wood Finish</h2>
                  <div className="flex flex-wrap gap-2.5">
                    {woods.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setWoodId(w.id)}
                        aria-pressed={selectedWood?.id === w.id}
                        className={
                          "px-3 py-2 text-xs border flex items-center gap-2 transition " +
                          (selectedWood?.id === w.id
                            ? "border-burgundy bg-burgundy text-ivory"
                            : "border-champagne hover:border-walnut")
                        }
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-warm"
                          style={{ background: w.hex }}
                        />
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <span className="eyebrow">Quantity</span>
                <div className="inline-flex items-center border border-champagne">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-sm hover:bg-cream"
                  >
                    −
                  </button>
                  <span className="px-4 py-1.5 text-sm">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-1.5 text-sm hover:bg-cream"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-solid w-full flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={16} />
                    Enquire on WhatsApp
                  </a>
                )}

                {settings?.checkoutEnabled && typeof product.price === "number" && product.price > 0 && (
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="btn btn-line w-full flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={16} />
                    {addedNotice ? "Added to Bag" : "Add to Bag"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleEnquireForm}
                  className={
                    whatsappUrl
                      ? "btn btn-line w-full"
                      : "btn btn-solid w-full"
                  }
                >
                  Request Bespoke Consultation
                </button>
              </div>

              {(product.dimensions || (product.specifications && product.specifications.length > 0)) && (
                <div className="border-t border-champagne pt-6 space-y-3 text-sm">
                  <h2 className="eyebrow text-walnut">Specifications</h2>
                  {product.dimensions && (
                    <div className="flex justify-between gap-4 border-b border-cream pb-2">
                      <span className="text-warm">Dimensions</span>
                      <span className="text-right">{product.dimensions}</span>
                    </div>
                  )}
                  {(product.specifications || []).map((spec, idx) => (
                    <div key={idx} className="flex justify-between gap-4 border-b border-cream pb-2">
                      <span className="text-warm">{spec.label}</span>
                      <span className="text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
