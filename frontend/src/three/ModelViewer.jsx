import { lazy, Suspense, useEffect, useState } from "react"
import { canWebGL } from "./store"
import { usingPlaceholder } from "./Sofa"
import WebGLFallback from "../components/WebGLFallback"

const ConfigStage = lazy(() => import("./Stage").then((m) => ({ default: m.ConfigStage })))

export default function ModelViewer({
  fabric,
  colour,
  wood,
  modelUrl,
  fallbackImage,
  productName,
  heightClass = "h-[44vh] sm:h-[55vh] lg:h-[68vh]",
}) {
  const [view, setView] = useState(null)
  const [isPlaceholder, setIsPlaceholder] = useState(false)

  useEffect(() => {
    let active = true
    usingPlaceholder(modelUrl).then((res) => {
      if (active) setIsPlaceholder(res)
    })
    return () => {
      active = false
    }
  }, [modelUrl])

  return (
    <div>
      <div className={`relative ${heightClass} bg-ivory overflow-hidden`}>
        {canWebGL() ? (
          <Suspense fallback={<p className="p-6 text-sm text-warm">Loading 3D preview…</p>}>
            <ConfigStage
              fabric={fabric}
              colour={colour}
              wood={wood}
              modelUrl={modelUrl}
              view={view}
            />
          </Suspense>
        ) : (
          <WebGLFallback imageUrl={fallbackImage} alt={productName} />
        )}
        {isPlaceholder && (
          <span className="absolute top-3 left-3 text-[10px] eyebrow bg-champagne text-deep px-2 py-1">
            Preview model — placeholder, not final product
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-3 mt-4 text-xs">
        {["front", "side", "rear", "reset"].map((n) => (
          <button
            key={n}
            type="button"
            className="btn btn-line !py-2 !px-4"
            onClick={() => setView({ name: n, stamp: Date.now() })}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="text-xs text-warm mt-3">Drag to rotate, scroll or pinch to zoom.</p>
    </div>
  )
}
