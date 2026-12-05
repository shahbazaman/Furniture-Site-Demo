import { useEffect, useRef, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Layers,
  MessageCircle,
  Minus,
  Plus,
  Rotate3d,
  Ruler,
  ShoppingBag,
} from "lucide-react"
import Nav from "../components/Nav"
import Footer from "../components/Footer"
import SEO from "../components/SEO"
import ProductCard from "../components/ProductCard"
import ModelViewer from "../three/ModelViewer"
import { productService } from "../services/productService"
import { testimonialService } from "../services/testimonialService"
import { useAutoCarousel } from "../hooks/useAutoCarousel"
import { useSettings } from "../context/SettingsContext"
import { useWishlist } from "../context/WishlistContext"
import { useCart } from "../context/CartContext"
import { setEnquiry } from "../context/enquiry"
import { formatPrice, formatStockStatus, getDisplayPrice } from "../utils/format"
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
  const [viewMode, setViewMode] = useState("3d")
  const [openPanels, setOpenPanels] = useState({
    desc: false,
    specs: true,
    disclaimer: false,
    qa: true,
  })
  const [questionText, setQuestionText] = useState("")
  const [related, setRelated] = useState([])
  const [reviews, setReviews] = useState([])
  const [addedNotice, setAddedNotice] = useState(false)
  const relatedRef = useRef()
  const relatedPause = useAutoCarousel(relatedRef, {
    intervalMs: 4200,
    gap: 20,
    enabled: related.length > 1,
  })

  const togglePanel = (key) => setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }))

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
        setViewMode(p.modelUrl ? "3d" : "images")

        productService
          .list({ limit: 8 })
          .then((res) => {
            if (!active) return
            const others = (res?.products || []).filter((item) => item._id !== p._id)
            setRelated(others.slice(0, 6))
          })
          .catch(() => {})

        testimonialService
          .list()
          .then((list) => {
            if (active && Array.isArray(list)) setReviews(list)
          })
          .catch(() => {})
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
        <SEO title="Piece Not Found — NAUME" />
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
  const priceLabel = formatPrice(getDisplayPrice(product))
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

  const brandName = settings?.brand?.name || "NAUME"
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
            <div className="lg:col-span-7 space-y-5">
              {product.modelUrl && images.length > 0 && (
                <div className="inline-flex border border-[#DCD4C8] bg-ivory p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("3d")}
                    className={
                      "px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] uppercase transition " +
                      (viewMode === "3d"
                        ? "bg-charcoal text-ivory"
                        : "text-charcoal hover:bg-cream")
                    }
                  >
                    3D Interactive View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("images")}
                    className={
                      "px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] uppercase transition " +
                      (viewMode === "images"
                        ? "bg-charcoal text-ivory"
                        : "text-charcoal hover:bg-cream")
                    }
                  >
                    Studio Images
                  </button>
                </div>
              )}

              {product.modelUrl && viewMode === "3d" ? (
                <ModelViewer
                  fabric={selectedMaterial}
                  colour={selectedColour?.hex}
                  wood={selectedWood?.hex}
                  modelUrl={product.modelUrl}
                  fallbackImage={images[0]}
                  productName={product.name}
                />
              ) : images.length > 0 ? (
                <div className="relative aspect-[4/3] bg-cream overflow-hidden border border-[#ECE6DD]">
                  <img
                    src={images[activeImage] || images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous product image"
                        onClick={() =>
                          setActiveImage((i) => (i - 1 + images.length) % images.length)
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-ivory/90 hover:bg-ivory text-charcoal flex items-center justify-center shadow-sm transition"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next product image"
                        onClick={() => setActiveImage((i) => (i + 1) % images.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-ivory/90 hover:bg-ivory text-charcoal flex items-center justify-center shadow-sm transition"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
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
                      onClick={() => {
                        setActiveImage(idx)
                        if (product.modelUrl) setViewMode("images")
                      }}
                      className={
                        "aspect-square overflow-hidden border transition " +
                        (viewMode === "images" && activeImage === idx
                          ? "border-burgundy"
                          : "border-champagne opacity-80 hover:opacity-100")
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

              <div className="flex flex-wrap items-center gap-4 border-y border-champagne py-3.5">
                <span className="text-xl font-medium text-charcoal">
                  {priceLabel}
                </span>
                <span className="eyebrow px-3 py-1 bg-cream text-deep">
                  {formatStockStatus(product.stockStatus)}
                </span>
              </div>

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

              <div className="space-y-3 pt-1">
                <div className="flex items-stretch gap-3">
                  <div className="inline-flex items-center border border-[#DCD4C8] bg-ivory shrink-0">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3.5 py-3 text-sm hover:bg-cream transition"
                    >
                      −
                    </button>
                    <span className="px-3.5 py-3 text-sm min-w-[2.25rem] text-center">{quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3.5 py-3 text-sm hover:bg-cream transition"
                    >
                      +
                    </button>
                  </div>

                  {settings?.checkoutEnabled && typeof product.price === "number" && product.price > 0 ? (
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="btn btn-solid flex-1 flex items-center justify-center gap-2 !py-3"
                    >
                      <ShoppingBag size={16} />
                      {addedNotice ? "Added to Bag" : "Add to Bag"}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleEnquireForm}
                      className="btn btn-solid flex-1 !py-3"
                    >
                      Request Consultation
                    </button>
                  )}
                </div>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-line w-full flex items-center justify-center gap-2 !py-3"
                  >
                    <MessageCircle size={16} />
                    Enquire on WhatsApp
                  </a>
                )}
              </div>

              <div className="grid grid-cols-4 border-y border-[#E6DFD5] py-3.5 text-center">
                <div className="px-1.5 border-r border-[#E6DFD5] flex flex-col items-center gap-1">
                  <Rotate3d size={17} className="text-charcoal" />
                  <span className="text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-charcoal leading-tight">
                    3D 360° Preview
                  </span>
                </div>
                <div className="px-1.5 border-r border-[#E6DFD5] flex flex-col items-center gap-1">
                  <Layers size={17} className="text-charcoal" />
                  <span className="text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-charcoal leading-tight">
                    Custom Finishes
                  </span>
                </div>
                <div className="px-1.5 border-r border-[#E6DFD5] flex flex-col items-center gap-1">
                  <Ruler size={17} className="text-charcoal" />
                  <span className="text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-charcoal leading-tight">
                    Made to Spec
                  </span>
                </div>
                <div className="px-1.5 flex flex-col items-center gap-1">
                  <MessageCircle size={17} className="text-charcoal" />
                  <span className="text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-charcoal leading-tight">
                    Studio Help
                  </span>
                </div>
              </div>

              <div>
                {product.description && (
                  <div className="border-b border-[#E6DFD5]">
                    <button
                      type="button"
                      onClick={() => togglePanel("desc")}
                      aria-expanded={openPanels.desc}
                      className="w-full flex items-center justify-between py-3.5 text-left text-sm font-medium text-charcoal"
                    >
                      <span>Description</span>
                      {openPanels.desc ? <Minus size={16} /> : <Plus size={16} />}
                    </button>
                    {openPanels.desc && (
                      <p className="pb-4 text-sm text-warm leading-relaxed">{product.description}</p>
                    )}
                  </div>
                )}

                <div className="border-b border-[#E6DFD5]">
                  <button
                    type="button"
                    onClick={() => togglePanel("specs")}
                    aria-expanded={openPanels.specs}
                    className="w-full flex items-center justify-between py-3.5 text-left text-sm font-medium text-charcoal"
                  >
                    <span>Specifications</span>
                    {openPanels.specs ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                  {openPanels.specs && (
                    <div className="pb-4 space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between gap-4 border-b border-cream pb-1.5">
                        <span className="text-warm">Availability</span>
                        <span className="text-right text-charcoal">{formatStockStatus(product.stockStatus)}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-cream pb-1.5">
                        <span className="text-warm">Dimensions</span>
                        <span className="text-right text-charcoal">
                          {product.dimensions || "Available on enquiry"}
                        </span>
                      </div>
                      {materials.length > 0 && (
                        <div className="flex justify-between gap-4 border-b border-cream pb-1.5">
                          <span className="text-warm">Materials</span>
                          <span className="text-right text-charcoal">
                            {materials.map((m) => m.label).join(", ")}
                          </span>
                        </div>
                      )}
                      {woods.length > 0 && (
                        <div className="flex justify-between gap-4 border-b border-cream pb-1.5">
                          <span className="text-warm">Wood Finishes</span>
                          <span className="text-right text-charcoal">
                            {woods.map((w) => w.label).join(", ")}
                          </span>
                        </div>
                      )}
                      {(product.specifications || []).map((spec, idx) => (
                        <div key={idx} className="flex justify-between gap-4 border-b border-cream pb-1.5">
                          <span className="text-warm">{spec.label}</span>
                          <span className="text-right text-charcoal">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-b border-[#E6DFD5]">
                  <button
                    type="button"
                    onClick={() => togglePanel("disclaimer")}
                    aria-expanded={openPanels.disclaimer}
                    className="w-full flex items-center justify-between py-3.5 text-left text-sm font-medium text-charcoal"
                  >
                    <span>Disclaimer &amp; Additional Info</span>
                    {openPanels.disclaimer ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                  {openPanels.disclaimer && (
                    <p className="pb-4 text-xs sm:text-sm text-warm leading-relaxed">
                      On-screen 3D colours, fabrics, and timber tones are digital studio previews and
                      may vary slightly depending on display calibration and natural grain variations.
                      Contact our studio for physical swatches prior to commissioning.
                    </p>
                  )}
                </div>

                <div className="border-b border-[#E6DFD5]">
                  <button
                    type="button"
                    onClick={() => togglePanel("qa")}
                    aria-expanded={openPanels.qa}
                    className="w-full flex items-center justify-between py-3.5 text-left text-sm font-medium text-charcoal"
                  >
                    <span>Have a question?</span>
                    {openPanels.qa ? <Minus size={16} /> : <Plus size={16} />}
                  </button>
                  {openPanels.qa && (
                    <div className="pb-4 space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {[
                          "What are the product dimensions?",
                          "What materials & finishes are available?",
                          "Can this piece be customized?",
                        ].map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => setQuestionText(prompt)}
                            className="text-xs px-3 py-1.5 rounded-full bg-cream border border-[#E2DAD0] text-charcoal hover:border-burgundy transition text-left"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          const q = questionText.trim() || `Question about ${product.name}`
                          setEnquiry(`${product.name} — Question: ${q}`, {
                            product: product._id,
                            selectedMaterial: selectedMaterial?.label || "",
                            selectedColour: selectedColour?.label || "",
                            selectedWood: selectedWood?.label || "",
                          })
                          navigate("/#contact")
                        }}
                        className="flex items-center gap-2 pt-1"
                      >
                        <input
                          type="text"
                          value={questionText}
                          onChange={(e) => setQuestionText(e.target.value)}
                          placeholder="Ask any question about this piece"
                          className="flex-1 bg-transparent border-b border-[#D5CCC0] py-2 text-sm outline-none focus:border-burgundy"
                        />
                        <button type="submit" className="btn btn-line !py-2 !px-4 text-xs">
                          Ask
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-cream border border-[#E6DFD5] p-4 rounded-sm text-xs sm:text-sm space-y-1">
                <p className="font-medium text-charcoal">Need Help in Buying?</p>
                <p className="text-warm">
                  {settings?.contact?.phone || whatsappUrl ? (
                    <>
                      {settings?.contact?.phone && (
                        <>
                          Call us at{" "}
                          <a href={`tel:${settings.contact.phone}`} className="underline text-charcoal">
                            {settings.contact.phone}
                          </a>
                        </>
                      )}
                      {settings?.contact?.phone && whatsappUrl && " or "}
                      {whatsappUrl && (
                        <>
                          connect on{" "}
                          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="underline text-burgundy">
                            WhatsApp
                          </a>
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      Submit a consultation request and our studio team will respond with finish &amp; sizing details.
                    </>
                  )}
                </p>
              </div>

              {related.length > 0 && (
                <div className="pt-2">
                  <p className="font-serif text-xl sm:text-2xl text-charcoal mb-3">Pairs well with</p>
                  <div className="grid grid-cols-2 gap-3">
                    {related.slice(0, 2).map((item) => (
                      <Link
                        key={item._id}
                        to={`/products/${item.slug}`}
                        className="flex items-center gap-3 p-2.5 border border-[#E6DFD5] bg-ivory hover:border-burgundy/60 transition"
                      >
                        <div className="w-14 h-14 shrink-0 bg-cream overflow-hidden">
                          {item.images?.[0] ? (
                            <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="ph w-full h-full" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-charcoal line-clamp-2">{item.name}</p>
                          <p className="text-[11px] text-warm mt-0.5">
                            {formatPrice(getDisplayPrice(item))}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-16 pt-12 border-t border-[#E6DFD5]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="eyebrow text-walnut">Curated Pairings</p>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl mt-1">You May Also Like</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Scroll related pieces left"
                    onClick={() =>
                      relatedRef.current?.scrollBy({ left: -320, behavior: "smooth" })
                    }
                    className="h-9 w-9 rounded-full border border-[#DCD4C8] bg-ivory hover:bg-cream flex items-center justify-center transition"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Scroll related pieces right"
                    onClick={() =>
                      relatedRef.current?.scrollBy({ left: 320, behavior: "smooth" })
                    }
                    className="h-9 w-9 rounded-full border border-[#DCD4C8] bg-ivory hover:bg-cream flex items-center justify-center transition"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
              <div
                ref={relatedRef}
                {...relatedPause}
                className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {related.map((item) => (
                  <div key={item._id} className="shrink-0 snap-start w-[70%] sm:w-[44%] lg:w-[24%]">
                    <ProductCard product={item} showBadge minimal />
                  </div>
                ))}
              </div>
            </section>
          )}

          {reviews.length > 0 && (
            <section className="mt-14 pt-10 border-t border-[#E6DFD5]">
              <p className="eyebrow text-walnut">Client Impressions</p>
              <h2 className="text-2xl sm:text-3xl mt-1 mb-6">Our Clients</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {reviews.slice(0, 3).map((r) => (
                  <figure key={r._id} className="bg-cream border border-[#E6DFD5] p-5 space-y-3">
                    <blockquote className="text-sm text-charcoal leading-relaxed">
                      “{r.review}”
                    </blockquote>
                    <figcaption className="eyebrow text-warm">
                      {r.customerName}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
