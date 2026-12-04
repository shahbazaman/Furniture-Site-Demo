import { useEffect, useState, lazy, Suspense } from "react"
import { Link } from "react-router-dom"
import { FABRICS, COLOURS, WOODS, MODEL_URL } from "../three/config"
import { canWebGL } from "../three/store"
import { usingPlaceholder } from "../three/Sofa"
import { setEnquiry } from "../context/enquiry"
import { productService } from "../services/productService"
import { useSettings } from "../context/SettingsContext"
import { formatPrice, formatStockStatus, getDisplayPrice } from "../utils/format"
import { buildWhatsAppUrl } from "../utils/whatsapp"

const ConfigStage = lazy(() => import("../three/Stage").then((m) => ({ default: m.ConfigStage })))

export default function Configurator() {
  const [product, setProduct] = useState(null)
  const [fabricId, setF] = useState("velvet")
  const [colourId, setC] = useState("burgundy")
  const [woodId, setW] = useState("walnut")
  const [view, setV] = useState(null)
  const [isPlaceholder, setIsPlaceholder] = useState(false)
  const { settings } = useSettings()

  useEffect(() => {
    let active = true
    productService
      .getBySlug("naume-signature-sofa")
      .catch(() => productService.list({ featured: true, limit: 1 }).then((d) => d.products?.[0]))
      .then((p) => {
        if (!active || !p) return
        setProduct(p)
        if (p.materials?.length) {
          setF((prev) => (p.materials.some((m) => m.id === prev) ? prev : p.materials[0].id))
        }
        if (p.colours?.length) {
          setC((prev) => (p.colours.some((c) => c.id === prev) ? prev : p.colours[0].id))
        }
        if (p.woodFinishes?.length) {
          setW((prev) => (p.woodFinishes.some((w) => w.id === prev) ? prev : p.woodFinishes[0].id))
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const materials = product?.materials?.length ? product.materials : FABRICS
  const colours = product?.colours?.length ? product.colours : COLOURS
  const woodFinishes = product?.woodFinishes?.length ? product.woodFinishes : WOODS

  const selectedFabric = materials.find((x) => x.id === fabricId) || materials[0]
  const selectedColour = colours.find((x) => x.id === colourId) || colours[0]
  const selectedWood = woodFinishes.find((x) => x.id === woodId) || woodFinishes[0]
  const modelUrl = product?.modelUrl || MODEL_URL
  const title = product?.name || "NAUME Signature Sofa"
  const priceLabel = formatPrice(getDisplayPrice(product))

  useEffect(() => {
    let active = true
    usingPlaceholder(modelUrl).then((res) => {
      if (active) setIsPlaceholder(res)
    })
    return () => {
      active = false
    }
  }, [modelUrl])

  const enquire = () => {
    setEnquiry(
      `I would like to enquire about the ${title}. Upholstery: ${selectedFabric?.label || ""}, colour: ${selectedColour?.label || ""}, wood finish: ${selectedWood?.label || ""}.`,
      {
        product: product?._id || null,
        selectedMaterial: selectedFabric?.label || "",
        selectedColour: selectedColour?.label || "",
        selectedWood: selectedWood?.label || "",
      }
    )
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const productUrl =
    typeof window !== "undefined" && product?.slug
      ? `${window.location.origin}/products/${product.slug}`
      : undefined
  const whatsappUrl = buildWhatsAppUrl(settings?.whatsappNumber, {
    productName: title,
    url: productUrl,
    material: selectedFabric?.label,
    colour: selectedColour?.label,
    wood: selectedWood?.label,
  })

  const Sw = ({ items, val, set, hex }) => (
    <div className="flex flex-wrap gap-3">
      {items.map((i) => (
        <button
          key={i.id}
          type="button"
          onClick={() => set(i.id)}
          aria-pressed={val === i.id}
          title={i.label}
          className={
            "px-3 py-2 text-xs border flex items-center gap-2 transition " +
            (val === i.id ? "border-burgundy bg-burgundy text-ivory" : "border-champagne hover:border-walnut")
          }
        >
          {hex && <span className="w-3 h-3 rounded-full border border-warm" style={{ background: i.hex }} />}
          {i.label}
        </button>
      ))}
    </div>
  )

  return (
    <section id="configurator" className="relative z-20 px-5 sm:px-8 md:px-12 py-10 md:py-14 bg-cream">
      <p className="eyebrow text-walnut">Configurator</p>
      <div className="flex flex-wrap items-baseline justify-between gap-4 mt-1.5 mb-5 md:mb-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl">{title}</h2>
        {product?.slug && (
          <Link to={`/products/${product.slug}`} className="eyebrow text-burgundy hover:underline">
            View full product page
          </Link>
        )}
      </div>

      <div className="grid lg:grid-cols-5 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-3">
          <div className="relative h-[36vh] sm:h-[46vh] lg:h-[52vh] bg-ivory border border-[#E6DFD5]">
            {canWebGL() ? (
              <Suspense fallback={null}>
                <ConfigStage
                  fabric={selectedFabric}
                  colour={selectedColour?.hex}
                  wood={selectedWood?.hex}
                  modelUrl={modelUrl}
                  view={view}
                />
              </Suspense>
            ) : (
              <div className="ph w-full h-full" />
            )}
            {isPlaceholder && (
              <span className="absolute top-3 left-3 text-[10px] eyebrow bg-champagne text-deep px-2 py-1">
                Preview model — placeholder, not final product
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-3 text-xs">
            {["front", "side", "rear", "reset"].map((n) => (
              <button
                key={n}
                type="button"
                className="btn btn-line !py-2 !px-4"
                onClick={() => setV({ name: n, stamp: Date.now() })}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-xs text-warm mt-2">Drag to rotate, scroll or pinch to zoom.</p>
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div>
            <h3 className="eyebrow mb-3">Upholstery</h3>
            <Sw items={materials} val={selectedFabric?.id} set={setF} />
          </div>
          <div>
            <h3 className="eyebrow mb-3">Colour</h3>
            <Sw items={colours} val={selectedColour?.id} set={setC} hex />
          </div>
          <div>
            <h3 className="eyebrow mb-3">Wood finish</h3>
            <Sw items={woodFinishes} val={selectedWood?.id} set={setW} hex />
          </div>
          <div className="text-sm text-warm border-t border-champagne pt-5 space-y-1.5">
            {product?.dimensions && <p>Dimensions: {product.dimensions}</p>}
            {priceLabel && <p className="text-charcoal font-medium">Price: {priceLabel}</p>}
            {product?.stockStatus && <p>Availability: {formatStockStatus(product.stockStatus)}</p>}
            {!product?.dimensions && !priceLabel && (
              <p>Dimensions, price and lead time: available on enquiry or via admin.</p>
            )}
          </div>
          <div className="space-y-3">
            <button type="button" onClick={enquire} className="btn btn-solid w-full">
              Enquire about this design
            </button>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-line w-full text-center block"
              >
                Enquire on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
